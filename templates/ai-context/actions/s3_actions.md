# AWS S3 Actions

## aws.s3.get_client

Create an AWS S3 client to interact with S3 Buckets.

**Best practices:**
- **This client is required and used by other S3 actions** such as aws.s3.upload, aws.s3.download, and aws.s3.list
- If `aws_access_key_id` and `aws_secret_access_key` are not provided, default credentials configured in the environment will be used
- Store the client in a variable to reuse across multiple S3 operations
- Access the client using `$s3_client` after execution
- Use environment variables or secure credential storage instead of hardcoding credentials

## aws.s3.upload

Upload a file to S3 Bucket.

**Best practices:**
- **Always verify if the file exists** before uploading using file.file_exists
- If `object_name` is not specified, the filename from `file_path` will be used
- Specify `file_mime_type` for proper content type handling
- Verify file size before uploading large files
- Use the S3 client created with aws.s3.get_client
- Handle errors appropriately for network issues or permission problems

## aws.s3.download

Downloads content from S3 Bucket.

**Best practices:**
- **Always verify if the destination path exists** or can be created before downloading
- Ensure there's enough disk space before downloading large files
- Verify `object_name` exists in the bucket before attempting download
- Use the S3 client created with aws.s3.get_client
- Handle errors for missing objects or permission issues
- Validate the downloaded file after completion

## aws.s3.list

List files in S3 Bucket.

**Best practices:**
- Use `prefix` to filter objects and reduce response size
- Access the list of bucket keys using `$bucket_keys`
- Access S3 objects using `$s3_objects`
- Validate if lists are empty before processing
- Use pagination for buckets with many objects
- Use the S3 client created with aws.s3.get_client
