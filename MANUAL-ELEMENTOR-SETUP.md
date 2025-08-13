# 🛠️ Manual Elementor Form Setup Guide

Since JSON import might not work, here's how to create the call-back form manually in Elementor.

## 🚀 **Step-by-Step Manual Creation:**

### **Step 1: Create New Page**
1. **Go to Pages → Add New**
2. **Click "Edit with Elementor"**
3. **Choose a blank template**

### **Step 2: Add Form Widget**
1. **Drag "Form" widget** from left panel
2. **Drop it on the page**

### **Step 3: Configure Form Settings**
1. **Click on the Form widget**
2. **Go to "Content" tab**
3. **Set Form Name**: `callback_form`
4. **Set Form ID**: `callback-form`

### **Step 4: Add Form Fields**

#### **Field 1: Full Name**
- **Type**: Text
- **Label**: Full Name
- **Placeholder**: Enter your full name
- **Required**: ✓ Yes
- **Width**: 100%

#### **Field 2: Email**
- **Type**: Email
- **Label**: Email Address
- **Placeholder**: Enter your email address
- **Required**: ✓ Yes
- **Width**: 100%

#### **Field 3: Phone**
- **Type**: Tel
- **Label**: Phone Number
- **Placeholder**: Enter your phone number
- **Required**: ✓ Yes
- **Width**: 100%

#### **Field 4: Date & Time Row**
Create a 2-column layout:

**Column 1 - Date:**
- **Type**: Date
- **Label**: Preferred Date
- **Required**: ✓ Yes
- **Width**: 50%

**Column 2 - Time:**
- **Type**: Select
- **Label**: Preferred Time
- **Required**: ✓ Yes
- **Width**: 50%
- **Options**:
  - Select time |
  - 9:00 AM | 09:00
  - 10:00 AM | 10:00
  - 11:00 AM | 11:00
  - 12:00 PM | 12:00
  - 1:00 PM | 13:00
  - 2:00 PM | 14:00
  - 3:00 PM | 15:00
  - 4:00 PM | 16:00
  - 5:00 PM | 17:00

#### **Field 5: Reason**
- **Type**: Select
- **Label**: Reason for Call Back
- **Required**: ✓ Yes
- **Width**: 100%
- **Options**:
  - Select a reason |
  - General Inquiry | general
  - Sales Question | sales
  - Technical Support | support
  - Partnership Opportunity | partnership
  - Other | other

#### **Field 6: Other Reason**
- **Type**: Textarea
- **Label**: Please specify
- **Placeholder**: Please provide more details...
- **Required**: ✗ No
- **Width**: 100%
- **Rows**: 3
- **CSS Classes**: `other-reason-field`

#### **Field 7: Description**
- **Type**: Textarea
- **Label**: Brief Description
- **Placeholder**: Additional details that would help us...
- **Required**: ✗ No
- **Width**: 100%
- **Rows**: 4

#### **Field 8: Urgency**
- **Type**: Radio
- **Label**: Urgency Level
- **Required**: ✗ No
- **Width**: 100%
- **Options**:
  - Low | low
  - Medium | medium
  - High | high
- **Default Value**: low

#### **Field 9: Newsletter**
- **Type**: Checkbox
- **Label**: Subscribe to our newsletter
- **Required**: ✗ No
- **Width**: 100%
- **Default Value**: ✗ Unchecked

### **Step 5: Configure Form Actions**
1. **Go to "Actions After Submit"**
2. **Click "Add Action"**
3. **Choose "Email"**
4. **Configure**:
   - **To**: `[field id="email"]`
   - **Subject**: Thank you for your call back request
   - **From**: Your company email
   - **Message**: Custom email template

### **Step 6: Style the Form**
1. **Go to "Style" tab**
2. **Button**:
   - **Text Color**: #ffffff
   - **Background**: #2563eb
   - **Hover Background**: #1d4ed8
   - **Border Radius**: 8px
3. **Fields**:
   - **Background**: #ffffff
   - **Border Color**: #e2e8f0
   - **Border Width**: 2px
   - **Border Radius**: 8px
4. **Labels**:
   - **Color**: #1e293b
   - **Font Weight**: 600

## 🔧 **Add Conditional Logic JavaScript:**

1. **Go to Elementor → Custom Code**
2. **Click "Add New"**
3. **Paste this code**:

```javascript
jQuery(document).ready(function($) {
    // Handle reason field change
    $(document).on('change', '#form-field-reason', function() {
        var reasonValue = $(this).val();
        var otherReasonField = $('.other-reason-field');
        
        if (reasonValue === 'other') {
            otherReasonField.show();
            otherReasonField.find('textarea').prop('required', true);
        } else {
            otherReasonField.hide();
            otherReasonField.find('textarea').prop('required', false).val('');
        }
    });
    
    // Set minimum date for callback date
    $(document).on('ready', function() {
        var today = new Date().toISOString().split('T')[0];
        $('#form-field-callback_date').attr('min', today);
    });
});
```

4. **Set Location**: Entire Site
5. **Click "Publish"**

## 🎨 **Add Custom CSS:**

1. **Go to Elementor → Custom CSS**
2. **Paste this CSS**:

```css
/* Hide other reason field by default */
.other-reason-field {
    display: none;
}

/* Form container styling */
.elementor-form {
    max-width: 600px;
    margin: 0 auto;
    background: #ffffff;
    padding: 40px;
    border-radius: 16px;
    box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .elementor-form .elementor-column {
        width: 100% !important;
    }
    
    .elementor-form .elementor-column + .elementor-column {
        margin-top: 20px;
    }
}
```

## ✅ **Final Result:**

You'll have a professional call-back form with:
- ✅ All required fields
- ✅ Conditional logic (Other Reason field)
- ✅ Professional styling
- ✅ Mobile responsiveness
- ✅ Form validation
- ✅ Email notifications

## 🚨 **Troubleshooting:**

### **If fields don't appear:**
- Make sure you're adding them to the Form widget
- Check that the Form widget is properly placed

### **If conditional logic doesn't work:**
- Verify JavaScript is added to Custom Code
- Check browser console for errors
- Ensure jQuery is loaded

### **If styling doesn't apply:**
- Check CSS syntax in Custom CSS
- Clear Elementor cache
- Verify CSS selectors

## 🎯 **Benefits of Manual Creation:**

- ✅ **More control** over each field
- ✅ **Easier troubleshooting**
- ✅ **Better understanding** of form structure
- ✅ **Customizable** to your exact needs
- ✅ **No import issues**

This manual approach gives you full control and avoids any JSON import compatibility issues!
