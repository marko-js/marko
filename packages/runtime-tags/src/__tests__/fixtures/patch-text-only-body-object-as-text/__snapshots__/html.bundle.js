// template.marko
_shells({ a: "a; ;<title></title>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<title>${_escape(input.v, $scope0_id, "ma", $scope0_reason, 0)}</title>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
}, 1);
