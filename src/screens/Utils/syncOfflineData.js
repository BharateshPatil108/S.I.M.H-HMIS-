import AsyncStorage from "@react-native-async-storage/async-storage";
import { uploadPhotos } from "../../Actions/DailyMealReportActions";
import { kitchenCleanlinessUploadPhotos } from "../../Actions/KitchenCleanlinessReportActions";
import { Alert } from 'react-native';
  
export const syncOfflineData = (dispatch) => {
    AsyncStorage.getItem("offlineUploads")
      .then((offlineData) => {
        // console.log("Offline records...", offlineData);
        offlineData = offlineData ? JSON.parse(offlineData) : [];

        offlineData = offlineData.filter(item => item !== null && typeof item === "object");

        const currentTime = new Date().getTime(); // Get current time in milliseconds
        const validTimeLimit = 5 * 60 * 1000; // 5 minutes in milliseconds

        // offlineData = offlineData.filter(item => {
        //     if (!item.timestamp) return false; // If no timestamp, discard it
        //     return (currentTime - item.timestamp) <= validTimeLimit;
        // });
        

        if (offlineData?.length === 0) {
            // console.log("No valid offline data to sync (expired or none available).");
            AsyncStorage.removeItem("offlineUploads"); // Clear expired data
            return;
        }
  
        if (offlineData?.length === 0) {
          // console.log("No offline data to sync.");
          return;
        }

        Alert.alert("Uploading local stored data....");
  
        // console.log(`🔄 Attempting to sync ${offlineData?.length} offline records...`);
  
        let uploadPromises = offlineData?.map((data, index) => {
          const formData = convertJsonToFormData(data);
  
          // console.log(`📡 Synced API call data `, formData);

        let apiCall;

        if (data.hasOwnProperty("postid")) {
          apiCall = uploadPhotos;
        } else if (data.hasOwnProperty("hostel_id")) {
          apiCall = kitchenCleanlinessUploadPhotos;
        } else {
          // console.log(`❌ Unknown data structure, skipping item ${index + 1}`);
          return Promise.resolve();
        }
  
          return dispatch(apiCall(formData))
            .then((response) => {
              // console.log(`✅ Synced item ${index + 1}:`, response);
  
              if (response.submittedStatus === 200) {
                Alert.alert("local stored data Uploaded Successfully.");
                // return removeUploadedData();
              } else if (response.status_code === 200) {
                Alert.alert("local stored data Uploaded Successfully.");
                // return removeUploadedData();
              }

              return removeUploadedData();
            })
            .catch((error) => {
              // console.log(`❌ Failed to sync item ${index + 1}:`, error.message);
            });
        });
  
        return Promise.all(uploadPromises);
      })
      .catch((error) => {
        // console.log("Error retrieving offline data:", error);
      });
  };

  // Function to convert JSON back to FormData
const convertJsonToFormData = (jsonData) => {
  const formData = new FormData();
  Object.keys(jsonData).forEach((key) => {
    if (key === "timestamp") return;
    if (key === "photo") {

      formData.append("photo", {
        uri: jsonData.photo.uri,
        name: jsonData.photo.name,
        type: jsonData.photo.type,
      });

    } else if (key === "inspection_photo") {

      formData.append("inspection_photo", {
        uri: jsonData.inspection_photo.uri,
        name: jsonData.inspection_photo.name,
        type: jsonData.inspection_photo.type,
      });

    }  else {
      formData.append(key, jsonData[key]);
    }
  });
  return formData;
};

  const removeUploadedData = async () => {
    try {
      await AsyncStorage.removeItem("offlineUploads");
      // console.log("Offline data cleared after successful upload.");
    } catch (error) {
      // console.log("Error clearing offline data:", error);
    }
  };

