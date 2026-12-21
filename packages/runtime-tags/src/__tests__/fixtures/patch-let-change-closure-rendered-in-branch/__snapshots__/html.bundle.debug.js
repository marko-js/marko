// template.marko
const $template = "<button class=mode>mode</button><p>A <!> B <!></p><!><!>";
const $walks = " bDb%c%l%c";
const $setup = [[], ["__tests__/template.marko/effect#2"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#2; bDb%c%l%;<button class=mode>mode</button><p>A <!> B <!></p><!><!>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 __tests__/template.marko/setup/handler#7!__tests__/template.marko/effect#3;D l D ;<i> </i><button class=inc> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let mode = "a";
	let lastA = 0;
	let lastB = 0;
	const handler = mode === "a" ? _resume_scoped((n) => {
		lastA = n;
	}, "__tests__/template.marko/fn/$handler#0", $scope0_id) : _resume_scoped((n) => {
		lastB = n;
	}, "__tests__/template.marko/fn/$handler2#1", $scope0_id);
	_html(`<button class=mode>mode</button>${_el_mark($scope0_id, "#button/0")}<p>A ${_text_mark($scope0_id, "#text/1", lastA, 2, 0, 0)} B ${_text_mark($scope0_id, "#text/2", lastB, 2, 0, 0)}</p>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<i>${_text_mark($scope1_id, "#text/0", typeof handler)}</i><button class=inc>${_text_mark($scope1_id, "#text/2", count)}</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#3");
			const $countChange = handler || void 0;
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#6", count, $countChange, 0, 0);
			_scope($scope1_id, {
				count,
				_: _scope_with_id($scope0_id),
				"TagVariableChange:count": $countChange
			}, "__tests__/template.marko", "7:2", {
				count: "8:8",
				"TagVariableChange:count": ["countChange", "8:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/3", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_let($scope0_id, "__tests__/template.marko/fill/mode#4", mode);
	_scope($scope0_id, { handler: _write_if($scope0_reason, 0) && handler }, "__tests__/template.marko", 0, { handler: "4:8" });
}, 1);
