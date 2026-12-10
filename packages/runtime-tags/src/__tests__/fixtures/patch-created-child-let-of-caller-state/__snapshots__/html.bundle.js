// tags/kid.marko
const $template$1 = "<p><!>:<!>:<!></p><button class=k>k</button>";
const $walks$1 = "D%c%c%l b";
const $setup$1 = [[], ["c0"]];
_shells({ c: "c !c0;D%c%c%l ;<p><!>:<!>:<!></p><button class=k>k</button>" });
var kid_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let k = input.v.toFixed(1);
	const doubled = input.v.toFixed(2);
	_html(`<p>${_text_mark($scope0_id, "a", k)}:${_text_mark($scope0_id, "b", doubled, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}:${_text_mark($scope0_id, "c", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</p><button class=k>k</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "c0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "c1", k);
	_scope($scope0_id, { i: k });
});

// tags/holder.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=inc>inc</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["b0"],
	["a>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button class=inc>inc</button>`)($template$1)}`] });
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.start;
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	kid_default({
		v: n,
		label: input.label
	});
	_patch_child_end();
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", n);
	_scope($scope0_id, {
		g: n,
		a: _existing_scope($childScope)
	});
});

// template.marko
_shells({
	a: "a; ;<div></div>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			holder_default({
				start: input.start,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["a2"], $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a0", "e");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a1", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label
	}) || ($fg__input_start && $ui__input_show && _patch_write($scope0_id, "xe", input.start, !_server_guard($scope0_reason, 2)), $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
