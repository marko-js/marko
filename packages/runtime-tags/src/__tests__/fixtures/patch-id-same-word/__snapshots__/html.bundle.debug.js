// template.marko
const $template = "<label> </label><input><label> </label><input>";
const $walks = " D l b D l b";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko; D l b D l ;<label> </label><input><label> </label><input>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_n = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const a$ = _id("a_");
	const a_ = _id("a_-1");
	_html(`<label${_attr("for", a$, $scope0_id, "#label/0", 0, 0)}>${_text_mark($scope0_id, "#text/1", input.n, $wg__input_n, $scope0_reason, 0)}</label><input${_attr("id", a$, $scope0_id, "#input/2", 0, 0)}><label${_attr("for", a_, $scope0_id, "#label/3", 0, 0)}>${_text_mark($scope0_id, "#text/4", input.n, $wg__input_n, $scope0_reason, 0)}</label><input${_attr("id", a_, $scope0_id, "#input/5", 0, 0)}>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
