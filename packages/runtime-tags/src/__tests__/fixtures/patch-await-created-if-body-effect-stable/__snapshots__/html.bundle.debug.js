// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect/v#0; ;<div></div>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#2"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", Promise.resolve(1), (v) => {
				const $scope2_id = _scope_id();
				_html(`<div></div>${_el_mark($scope2_id, "#div/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect/v#0");
				_patch_write($scope2_id, "PatchWrite:v", v, 1);
				_scope($scope2_id, { v }, "__tests__/template.marko", "2:4", { v: "2:10" });
			}, 1, 0, 0, 0, 0);
			_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
