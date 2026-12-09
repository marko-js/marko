// template.marko
_shells({ a: "a; D l b D l ;<label> </label><input><label> </label><input>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_n = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const a$ = _id("A");
	const a_ = _id("B");
	_html(`<label${_attr("for", a$, $scope0_id, "a", 0, 0)}>${_text_mark($scope0_id, "b", input.n, $wg__input_n, $scope0_reason, 0)}</label><input${_attr("id", a$, $scope0_id, "c", 0, 0)}><label${_attr("for", a_, $scope0_id, "d", 0, 0)}>${_text_mark($scope0_id, "e", input.n, $wg__input_n, $scope0_reason, 0)}</label><input${_attr("id", a_, $scope0_id, "f", 0, 0)}>`);
	_scope($scope0_id, {});
}, 1);
