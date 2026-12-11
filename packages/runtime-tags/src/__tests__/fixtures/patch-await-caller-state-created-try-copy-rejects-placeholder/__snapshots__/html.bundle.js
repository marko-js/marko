// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b5"]]];
_shells({
	b3: "b3;D ;<b> </b>",
	b1: "b1",
	b4: [[[["Pa", "b3"]]], ";b%;<!><!><!>"],
	b5: [[[[
		"Tc",
		"b4",
		"b1"
	]]], ";D%c%l%;<p><!>:<!></p><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_inner = _write_if($scope0_reason, 3), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope1_id, "b", x, $wg__input_promise * 2, $scope0_reason, 1)}</p>`);
		_try($scope1_id, "c", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.inner, (y) => {
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "a", y, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</b>`);
				_scope($scope4_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 3);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "b0", 1);
			$wi__input_inner && _subscribe(_unfilled_if($scope0_reason, 3) && $input_inner__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 3) && "b0", 0);
			$wi__input_inner && _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			_scope_id();
			_html("<i>caught</i>");
		}, 0, "b1");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b2", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, {}), $cg__input_label && "b2", $wg__input_promise || $wg__input_label);
		$wg__input_promise || $wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		h: $wi__input_inner && _unfilled_if($scope0_reason, 3) && $input_inner__closures,
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures
	});
});

// template.marko
const $setup = [[[
	"Tc",
	"a4",
	"",
	"a6"
]], ["a7"]];
_shells({
	a4: "a4;b%;<!><!><!>",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a3: [[
		["a1", "a2"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 2), $ui__input_label = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	const $q__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let q = input.inner;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(142 | _updates_from($scope0_reason, 3) << 5);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_await_default({
					promise: p,
					inner: q,
					label: input.label
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
				_subscribe($q__closures, _subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), $cg__input_label && "a0", 0), "a1", 0), "a2", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a3"], $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a5", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a5", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a6");
	_script($scope0_id, "a7");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a9", p);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a10", q);
	_patch_let($scope0_id, "a11", resolve);
	_scope($scope0_id, {
		i: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		j: $wi__input_show && p,
		k: $wi__input_show && q,
		l: resolve,
		n: _write_if($scope0_reason, 3) && ($ui__input_label || $ui__input_show) && $input_label__closures,
		o: $p__closures,
		p: $q__closures,
		m: $wi__input_show && $ui__input_show && $input_show__closures
	}) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xi", input.label, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "a8", "i");
}, 1);
