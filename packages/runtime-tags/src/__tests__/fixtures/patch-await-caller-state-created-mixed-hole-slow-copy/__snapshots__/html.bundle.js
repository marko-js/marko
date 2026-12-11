// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b3"]]];
_shells({
	b3: "b3;D lD ;<p> </p><i> </i>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_label__OR__input_other = _unfilled_if($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_other = _write_guard($scope0_reason, 0), $wg__input_promise = _write_guard($scope0_reason, 1), $cg__input_other = _client_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 2), $wi__input_other = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_other__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.label + ":" + input.other, $wg__input_label__OR__input_other, $scope0_reason, 0)}</p><i>${_text_mark($scope1_id, "b", x, $wg__input_promise, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "b0");
		_unfilled_if($scope0_reason, 3) && $cg__input_other && _patch_subscribe($scope1_id, "b1");
		_patch_render($scope1_id, "b2", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + (_filled_guard($scope0_reason, 3) ? " ^f" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_other__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "b0", $wg__input_label__OR__input_other || $wg__input_promise), $cg__input_other && "b1", $wg__input_label__OR__input_other || $wg__input_promise);
		$wg__input_label__OR__input_other || $wg__input_promise || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		e: $wi__input_other && $ui__input_label__OR__input_other && input.label,
		f: $wi__input_label && $ui__input_label__OR__input_other && input.other,
		g: $wi__input_label && $ui__input_label__OR__input_other && $input_label__closures,
		h: $wi__input_other && $ui__input_label__OR__input_other && $input_other__closures
	}) || (_filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.other, !_server_guard($scope0_reason, 3)));
});

// template.marko
_shells({
	a: "a !a2; b b%;<button class=q>q</button><button class=swap>swap</button><!><!>",
	a1: [[
		["a5", "a6"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let q = "q0";
	let p = input.promise;
	_html(`<button class=q>q</button>${_el_mark($scope0_id, "a")}<button class=swap>swap</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(142 | _updates_from($scope0_reason, 2) << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				label: input.label,
				other: q
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_script($scope0_id, "a2");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "h");
	_patch_let($scope0_id, "a3", q);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a4", p);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		i: $wi__input_show && q,
		j: $wi__input_show && p
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2));
}, 1);
