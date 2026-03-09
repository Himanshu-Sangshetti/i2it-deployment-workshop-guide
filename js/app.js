/**
 * AWS Deployment Workshop – Portfolio app
 * Sets deployment badge from hostname when possible.
 */

(function () {
  function inferDeploymentMethod() {
    const host = window.location.hostname;
    if (host.includes('s3') || host.includes('s3-website')) return 'S3';
    if (host.includes('amplifyapp.com') || host.includes('amplify')) return 'Amplify';
    if (host.includes('amazonaws.com') && host.includes('ec2')) return 'EC2';
    return 'Workshop';
  }

  const badge = document.getElementById('deployment-badge');
  if (badge) {
    badge.textContent = inferDeploymentMethod();
  }
})();
