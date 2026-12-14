// tags/counter.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/tags/counter.marko_0"]];
_shells({ "__tests__/tags/counter.marko": "__tests__/tags/counter.marko !__tests__/tags/counter.marko_0; D ;<button> </button>" });
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.label + $global$1.suffix, 1, (2 | $uf__input_label) << 1, 0)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_fill_global_subscribe("__tests__/tags/counter.marko_0_input_label#4_$global_suffix#6", $scope0_id, _client_guard($scope0_reason, 1));
	_script($scope0_id, "__tests__/tags/counter.marko_0");
	_filled_guard($scope0_reason, 1) && _unfilled_if((2 | $uf__input_label) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_label", input.label, 1);
	_scope($scope0_id, {
		input,
		input_label: (_unfilled_if($scope0_reason, 1) || _unfilled_if()) && input.label
	}, "__tests__/tags/counter.marko", 0, {
		input: 0,
		input_label: ["input.label"]
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<output> </output><!><!>";
const $walks = "D l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;D l%;<output> </output><!><!>",
	"__tests__/template.marko_1*shell": [[
		["__tests__/template.marko_1_count#0:6/setup"],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<output>${_text_mark($scope0_id, "#text/0", count)}</output>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(30);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			counter_default({
				label: input.label,
				increment: _resume_scoped(function() {
					count++;
				}, "__tests__/template.marko_1/increment", $scope1_id)
			});
			_patch_child_end();
			_patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:5_count#0:6/setup", _filled_guard($scope0_reason, 1) && "^input_label");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:5/setup", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#6/fill", count);
	_scope($scope0_id, {
		input_label: input.label,
		count
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "1:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
}, 1);
