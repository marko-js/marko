// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup = [[], ["b1"]];
_shells({ b: "b !b1; D ;<button> </button>" });
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<button>${_text_mark($scope0_id, "b", input.label + $global$1.suffix, 1, (2 | $uf__input_label) << 1, 0)}</button>${_el_mark($scope0_id, "a")}`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 1));
	_script($scope0_id, "b1");
	_filled_guard($scope0_reason, 1) && _unfilled_if((2 | $uf__input_label) << 1, 0) && _patch_write($scope0_id, "we", input.label, 1);
	_scope($scope0_id, {
		d: input,
		e: (_unfilled_if($scope0_reason, 1) || _unfilled_if()) && input.label
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a !;D l%;<output> </output><!><!>",
	a2: [[
		["a5"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<output>${_text_mark($scope0_id, "a", count)}</output>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(30);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			counter_default({
				label: input.label,
				increment: _resume_scoped(function() {
					count++;
				}, "a0", $scope1_id)
			});
			_patch_child_end();
			_patch_render($scope1_id, "a1", _filled_guard($scope0_reason, 1) && "^f");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "f");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		f: input.label,
		g: count
	}) || $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1));
}, 1);
