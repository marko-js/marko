// tags/field.marko
const $template$1 = "<input>";
const $setup$1 = [[]];
_shells({ b: "b; ;<input>" });
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<input${_attr("aria-label", input.label, $scope0_id, "a", $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_label);
	_scope($scope0_id, { d: input.label }) || $fg__input_label && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0));
});

// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "c2"]]];
_shells({
	c2: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b")};${/*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$1)}`],
	c: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise__OR__input_label = _write_guard($scope0_reason, 0), $ui__input_promise__OR__input_label = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 2), $fg__input_promise = _filled_guard($scope0_reason, 1);
		$fg__input_promise && $ui__input_label && _patch_write($scope1_id, "xd", x, !_server_guard($scope0_reason, 1));
		_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		field_default({ label: input.label });
		_patch_child_end();
		_html(`<p>${_text_mark($scope1_id, "b", x + " " + input.label, $wg__input_promise__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "c0", $cg__input_label);
		_patch_render($scope1_id, "c1", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + ($fg__input_promise ? " d" : "")).slice(1), $scope0_reason, 0);
		_subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			d: $wi__input_label && _unfilled_if($scope0_reason, 0) && x,
			a: _existing_scope($childScope)
		}), $cg__input_label && "c0", $wg__input_promise__OR__input_label);
		$wg__input_promise__OR__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_promise__OR__input_label || _unfilled_if($scope0_reason, 2)) && input.label,
		f: $wi__input_label && $ui__input_promise__OR__input_label && $input_label__closures
	}) || _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2));
});

// template.marko
_shells({
	a: "a !a2; b b%;<button class=open>wait</button><button class=settle>settle</button><!><!>",
	a1: [[
		["a5"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let value = input.promise;
	let settle = void 0;
	_html(`<button class=open>wait</button>${_el_mark($scope0_id, "a")}<button class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(14 | _updates_from($scope0_reason, 2) << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: value,
				label: input.label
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
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", value);
	_patch_let($scope0_id, "a4", settle);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		i: $wi__input_show && value,
		j: settle
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 2));
}, 1);
