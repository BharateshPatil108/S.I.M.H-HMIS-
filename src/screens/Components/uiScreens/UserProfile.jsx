import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { connect } from 'react-redux';
import * as CommanApiActions from '../../../Actions/CommanApiActions';
import { useUser } from '../../Utils/UserProvider';
import LineDotsLoader from '../../Components/LineDotsLoader';
import Util from '../../Utils/Util';

const UserProfile = (props) => {
    const { t } = useTranslation();
    const { user_post_id, userType, user_post_name } = useUser();
    const [loading, setLoading] = useState(false);
    const [profileData, setprofileData] = useState([]);

    useEffect(() => {
        if (userType === 2) {
                return;
            }

        setLoading(true);
        if (user_post_id) {
            // console.log('Fetching profile for user_post_id:', user_post_id);
            props.myProfile(user_post_id);
        } else {
            // console.log('user_post_id is missing.');
        }
    }, [user_post_id]);

    useEffect(() => {
        if (props.isMyProfileSuccess) {
            setprofileData(props.MyProfileModel || []);
            setLoading(false);
        }
    }, [props.isMyProfileSuccess]);

    const renderProfileDetail = (label, value) => (
        <View style={styles.detailContainer}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.colon}>: </Text>
            <Text style={styles.value}>{value || ' '}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
        {loading ? (
            <View style={styles.loaderContainer}>
                <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
            </View>
        ) : (
            <ScrollView contentContainerStyle={styles.scrollContent}>
            {userType === 2 ? ( 
                <View style={styles.card}>
                    <View style={styles.detailContainer}>
                      <Text style={styles.label}>{t('name')}</Text>
                      <Text style={styles.colon}>: </Text>
                      <Text style={styles.value}>{user_post_name}</Text>
                    </View>
                </View>
            ) : (
                <View style={styles.card}>
                    {renderProfileDetail(t('emp_name'), profileData?.employeed_name, 'person')}
                    {renderProfileDetail(t('employeed_id'), profileData?.employeed_id, 'id-card')}
                    {renderProfileDetail(t('loc_name'), profileData?.employee_location, 'location')}
                    {renderProfileDetail(t('role_name'), profileData?.employee_role_name, 'briefcase')}
                    {renderProfileDetail(t('design_name'), profileData?.employee_designation_name, 'star')}
                    {renderProfileDetail(t('post_name'), profileData?.employee_posting_name, 'paper-plane')}
                    {renderProfileDetail(t('gender'), profileData?.employee_gender_short_type, 'gender')}
                    {renderProfileDetail(t('kgid_id'), profileData?.employeed_KGID_number, 'card')}
                    {renderProfileDetail(t('emp_charge'), profileData?.employee_charge_etype, 'shield')}
                    {renderProfileDetail(t('charge_taken_date'), Util.formatDateOnly(profileData?.employee_joining_date), 'calendar')}
                    {renderProfileDetail(t('email'), profileData?.employee_email_id, 'mail')}
                    {renderProfileDetail(t('dob'), Util.formatDateOnly(profileData?.employee_dob), 'cake')}
                    {renderProfileDetail(t('emp_mob_no'), profileData?.employee_contact_number, 'call')}
                    {renderProfileDetail(t('address'), profileData?.employee_address, 'home')}
                </View>
            )}
            </ScrollView>
        )}
    </View>
    );
};

function mapStateToProps(state) {
    return {
        MyProfileModel: state.Comman_Api_Reducer.MyProfileModel,
        isMyProfileIn: state.Comman_Api_Reducer.isMyProfileIn,
        isMyProfileSuccess: state.Comman_Api_Reducer.isMyProfileSuccess,
        MyProfileError: state.Comman_Api_Reducer.MyProfileError,
    };
}

function mapDispatchToProps(dispatch) {
    return {
        myProfile: (fields) => dispatch(CommanApiActions.myProfile(fields)),
        setMyProfileSuccess: () => dispatch(CommanApiActions.setMyProfileSuccess()),
        setMyProfileError: () => dispatch(CommanApiActions.setMyProfileError()),
    };
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    scrollContent: {
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
        marginBottom: 20,
    },
    detailContainer: {
        flexDirection: 'row',
        marginBottom: 15,
        alignItems: 'center',
    },
    label: {
        fontSize: 16,
        color: '#414A4C',
        width: 120,
        lineHeight: 24,
    },
    colon: {
        marginHorizontal: 5,
        color: '#414A4C',
        fontSize: 16,
        fontWeight: 'bold',
        lineHeight: 24,
    },
    value: {
        fontSize: 16,
        color: '#000',
        fontWeight: '500',
        flex: 1,
        flexWrap: 'wrap',
        lineHeight: 24,
    },
});

export default connect(mapStateToProps, mapDispatchToProps)(UserProfile);
