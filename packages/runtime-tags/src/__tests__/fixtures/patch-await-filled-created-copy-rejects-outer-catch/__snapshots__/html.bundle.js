// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b4"]]];
_shells({
	b2: "b2;D ;<b> </b>",
	b1: "b1",
	b3: [[[["Pa", "b2"]]], ";b%;<!><!><!>"],
	b4: [[[[
		"Tb",
		"b3",
		"b1"
	]]], ";D l%;<p> </p><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_inner = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_try($scope1_id, "b", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.inner, (y) => {
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "a", y, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</b>`);
				_scope($scope4_id, {});
			}, 1, 0, 1, 0, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b0", 1);
			$wi__input_inner && _subscribe(_unfilled_if($scope0_reason, 1) && $input_inner__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 1) && "b0", 0);
			$wi__input_inner && _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			_scope_id();
			_html("<i>caught</i>");
		}, 0, "b1");
		_scope($scope1_id, {});
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: $wi__input_inner && _unfilled_if($scope0_reason, 1) && $input_inner__closures });
});

// template.marko
const $setup = [[[
	"Ta",
	"a4",
	"a3"
]]];
_shells({
	a3: "a3",
	a4: "a4;b%;<!><!><!>",
	a: [$setup, ";b%;<!><!><!>"],
	a2: [[
		["a1"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_promise = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $q__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let q = input.inner;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(8 | _updates_from($scope0_reason, 2) << 1);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_await_default({
					promise: input.promise,
					inner: q
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", $cg__input_promise);
				_subscribe($q__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), $cg__input_promise && "a0", 0), "a1", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a2"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a5", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a5", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		_scope_id();
		_html("<u>outer caught</u>");
	}, 0, "a3");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a7", q);
	_scope($scope0_id, {
		f: $wi__input_show && ($ui__input_show || $ui__input_promise) && input.promise,
		g: $wi__input_show && q,
		i: _write_if($scope0_reason, 2) && ($ui__input_promise || $ui__input_show) && $input_promise__closures,
		j: $q__closures,
		h: $wi__input_show && $ui__input_show && $input_show__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xf", input.promise, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a6", "f");
}, 1);
