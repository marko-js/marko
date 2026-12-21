// template.marko
const $template = "<main><h1> </h1><p>Last <!></p><!></main>";
const $walks = "E lDb%l%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;E lDb%l%;<main><h1> </h1><p>Last <!></p><!></main>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/handler#5!__tests__/template.marko/effect#1;Db%l ;<span>Seen <!></span><button>+</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	let handler = _resume_scoped((next) => {
		last = next;
	}, "__tests__/template.marko/fn/$handler#0", $scope0_id);
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><p>Last ${_text_mark($scope0_id, "#text/1", last, 2, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "#text/0", count, 2)}</span><button>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			const $countChange = handler || void 0;
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#4", count, $countChange, 0, 0);
			_scope($scope1_id, {
				count,
				_: _scope_with_id($scope0_id),
				"TagVariableChange:count": $countChange
			}, "__tests__/template.marko", "6:4", {
				count: "7:10",
				"TagVariableChange:count": ["countChange", "7:10"]
			});
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 1);
	_html("</main>");
	_patch_let($scope0_id, "__tests__/template.marko/fill/handler#2", handler);
	_scope($scope0_id, { handler: _write_if($scope0_reason, 1) && handler }, "__tests__/template.marko", 0, { handler: "2:6" });
}, 1);
