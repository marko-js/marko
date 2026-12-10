// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
function load() {
	return Promise.resolve({
		name: "a",
		items: ["i"]
	});
}
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko_1*content"]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D%c%c%;<p><!>:<!>:<!></p>",
	"__tests__/template.marko": [$setup, "; b%;<button class=swap>swap</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let p = load();
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_await($scope0_id, "#text/1", p, (x) => {
		const $scope1_id = _scope_id();
		const { name, ...others } = x;
		_html(`<p>${_text_mark($scope1_id, "#text/0", name)}:${_text_mark($scope1_id, "#text/1", Object.keys(others).length, 2)}:${_text_mark($scope1_id, "#text/2", input.label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {}, "__tests__/template.marko", "6:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe");
	}, 1, 1, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_p#5/fill", p);
	_scope($scope0_id, { "ClosureScopes:input_label/6": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures }, "__tests__/template.marko", 0);
}, 1);
