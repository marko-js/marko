// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#1",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.tag, {}, 2, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(" body");
		_script($scope1_id, "__tests__/template.marko/effect#1", 0);
	}, $scope0_id), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
