// template.marko
const $template = "<button>set</button><p> </p><!><!>";
const $walks = " bD l%c";
const $setup = [[["PatchAwaitBody:#text/2", "__tests__/template.marko/shell#3"]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/subscribe/count#1 __tests__/template.marko/setup/count+value#4;D ;<span> </span>",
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
		_subscribe($count__closures, _scope($scope1_id, { value }, "__tests__/template.marko", "5:2", { value: "5:8" }), "__tests__/template.marko/subscribe/count#1");
	}, 1, 0, 1, 0, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#2", count);
	_scope($scope0_id, { "ClosureScopes:count/7": $count__closures }, "__tests__/template.marko", 0);
}, 1);
