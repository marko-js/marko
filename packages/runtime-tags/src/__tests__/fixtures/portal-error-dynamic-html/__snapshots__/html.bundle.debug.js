// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $portal_target = input.target;
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html("<span></span>");
	}, $scope0_id, "#portal/0", _write_guard($scope0_reason, 0));
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
