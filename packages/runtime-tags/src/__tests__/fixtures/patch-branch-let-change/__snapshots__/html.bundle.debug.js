// template.marko
const $template = "<main><h1> </h1><!></main>";
const $walks = "E l%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;E l%;<main><h1> </h1><!></main>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#1;Db%l ;<p>Seen <!></p><button>+</button>"
});
function $valueChange(next) {
	document.querySelector("main").dataset.attempt = String(next);
}
_resume("__tests__/template.marko/fn/$valueChange#0", $valueChange);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<p>Seen ${_text_mark($scope1_id, "#text/0", count, 2)}</p><button>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			const $countChange = $valueChange || void 0;
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#3", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "PatchWrite:TagVariableChange:count", $countChange);
			_scope($scope1_id, {
				count,
				"TagVariableChange:count": $countChange
			}, "__tests__/template.marko", "3:4", {
				count: "4:10",
				"TagVariableChange:count": ["countChange", "4:10"]
			});
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
