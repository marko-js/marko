// template.marko
const $template = "<p>Last <!></p><!><span> </span>";
const $walks = "Db%l%bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;Db%l%bD ;<p>Last <!></p><!><span> </span>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#1; b D ;<button class=swap>swap</button><button class=inc> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	_html(`<p>Last ${_text_mark($scope0_id, "#text/0", last, 2, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let handler = _resume_scoped((next) => {
				last = next;
			}, "__tests__/template.marko/fn/$handler#0", $scope1_id);
			let count = 0;
			_html(`<button class=swap>swap</button>${_el_mark($scope1_id, "#button/0")}<button class=inc>${_text_mark($scope1_id, "#text/2", count)}</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			const $countChange = handler || void 0;
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#3", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "PatchWrite:TagVariableChange:count", $countChange, 0, 0);
			_scope($scope1_id, {
				count,
				_: _scope_with_id($scope0_id),
				"TagVariableChange:count": $countChange
			}, "__tests__/template.marko", "3:2", {
				count: "5:8",
				"TagVariableChange:count": ["countChange", "5:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	_html(`<span>${_text_mark($scope0_id, "#text/2", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</span>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
