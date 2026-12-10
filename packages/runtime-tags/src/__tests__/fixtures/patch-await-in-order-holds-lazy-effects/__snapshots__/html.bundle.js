// child.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup$1 = [[], ["a0"]];
_shells({ a: "a !a0; D ;<button> </button>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "b", input.value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		e: input.valueChange,
		f: input.value
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.valueChange, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.value, !_server_guard($scope0_reason, 1)));
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush$1, "_a");
const $setup = [
	[["Pd", "b2"]],
	[],
	["b>", $setup$1]
];
_shells({
	b2: "b2;D ;<div> </div>",
	b: [$setup, `;${((_w0) => `b%b/${_w0}&D l%c`)($walks)};${((_w0) => `<!><!>${_w0}<p> </p><!><!>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let value = 0;
	_set_scope_reason(8);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	$Child_withLoadAssets({
		value,
		valueChange: _resume_scoped((_new_value) => value = _new_value, "b0", $scope0_id)
	});
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", input.label, $wg__input_label, $scope0_reason, 0)}</p>`);
	_await($scope0_id, "d", resolveAfter(input.label, 3), (v) => {
		const $scope1_id = _scope_id();
		_html(`<div>${_text_mark($scope1_id, "a", v, $wg__input_label, $scope0_reason, 0)}</div>`);
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_patch_let($scope0_id, "b1", value);
	_scope($scope0_id, { b: _existing_scope($childScope) });
	$wg__input_label || _resume_branch($scope0_id);
}, 1);
