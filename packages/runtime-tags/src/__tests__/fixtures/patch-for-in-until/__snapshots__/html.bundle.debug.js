// template.marko
const $template = "<ul><!><!></ul><button>+</button>";
const $walks = "D%b%l b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b%l ;<ul><!><!></ul><button>+</button>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<li> </li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<ul>");
	_for_in({
		a: input.label,
		b: count
	}, (k, v) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_escape(k)}=${_text_mark($scope1_id, "#text/1", v, 2)}</li>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "3:4");
	}, 0, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_for_until(input.on ? 2 : 1, 0, 1, (i) => {
		const $scope2_id = _scope_id();
		_html(`<li>${_text_mark($scope2_id, "#text/0", i, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</li>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
	}, 0, $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 1);
	_html(`</ul><button>+</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label+count#2", $fg__input_label && "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, {
		input_label: input.label,
		count
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "1:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
