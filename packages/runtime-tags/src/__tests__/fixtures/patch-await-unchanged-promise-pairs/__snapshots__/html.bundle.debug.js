// template.marko
const $template = "<button>set</button><p> </p><!><!>";
const $walks = " bD l%c";
const $setup = [[[
	"PatchAwaitBody:#text/2",
	"__tests__/template.marko_1*content",
	"1"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_count#0:6/subscribe __tests__/template.marko_1_count#0:6_value#2/setup;D ;<span> </span>",
	"__tests__/template.marko": [$setup, "; bD l%;<button>set</button><p> </p><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_await($scope0_id, "#text/2", resolveAfter(1, 1), (value) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "#text/0", count + value)}</span>`);
		_patch_write($scope1_id, "PatchWrite:value", value, 1);
		_subscribe($count__closures, _scope($scope1_id, { value }, "__tests__/template.marko", "5:2", { value: "5:8" }), "__tests__/template.marko_1_count#0:6/subscribe");
	}, 1, 0, 1, 0, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, { "ClosureScopes:count/7": $count__closures }, "__tests__/template.marko", 0);
}, 1);
