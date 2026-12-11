// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b2"]]];
_shells({
	b2: "b2;D%c%c%c%;<p><!>|<!>|<!>|<!></p>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_c = _client_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_c__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let m = input.c;
		_html(`<p>${_text_mark($scope1_id, "a", input.label, _write_guard($scope0_reason, 3), $scope0_reason, 3)}|${_text_mark($scope1_id, "b", m, 2, $cg__input_c << 1, 0)}|${_text_mark($scope1_id, "c", input.c, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}|${_text_mark($scope1_id, "d", x, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b0", $cg__input_c);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_c__closures, _scope($scope1_id, {}), $cg__input_c && "b0"), $cg__input_label && "b1");
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_c__closures,
		h: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_label__closures
	});
});

// template.marko
_shells({
	a: "a !a2; b b D l%;<button class=open>pend</button><button class=settle>settle</button><button class=bump> </button><!><!>",
	a1: [[
		["a6", "a7"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	let c = "c0";
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}<button class=bump>${_text_mark($scope0_id, "d", c)}</button>${_el_mark($scope0_id, "c")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(46 | _updates_from($scope0_reason, 2) << 7);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				c,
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
	}, $scope0_id, "e", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_script($scope0_id, "a2");
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "j");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_patch_let($scope0_id, "a4", resolve);
	_patch_let($scope0_id, "a5", c);
	_scope($scope0_id, {
		j: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		k: $wi__input_show && p,
		l: resolve,
		m: c
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xj", input.label, !_server_guard($scope0_reason, 2));
}, 1);
