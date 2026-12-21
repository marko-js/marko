// template.marko
const $template = "<button> </button><ul></ul>";
const $walks = " D l b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l ;<button> </button><ul></ul>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 __tests__/template.marko/setup/n#4;D%c%c%;<li><!>:<!>:<!></li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}<ul>`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", item, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope1_id, "#text/1", $global$1.x, 2, 4, 0)}:${_text_mark($scope1_id, "#text/2", n, 2)}</li>`);
		_fill_global_subscribe("__tests__/template.marko/global/$global_x#3", $scope0_id);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4");
	}, 0, $scope0_id, "#ul/2", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
