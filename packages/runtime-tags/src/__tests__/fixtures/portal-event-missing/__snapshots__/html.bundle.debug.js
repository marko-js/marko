// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $portal_target = input.target;
	_portal_resume($scope0_id, 0, 1, { "Portal:1": $portal_target }, 1, "Portal:1");
	_script($scope0_id, "__tests__/template.marko_0", 0);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/template.marko", 0);
	_resume_branch($scope0_id);
}, 1);
