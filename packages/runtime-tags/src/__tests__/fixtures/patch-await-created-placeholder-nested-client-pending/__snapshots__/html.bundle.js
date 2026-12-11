// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b5"]]];
_shells({
	b4: "b4 b1!b0; D%c%;<button class=inc><!>:<!></button>",
	b5: [[[["Pc", "b4"]]], ";D l b%;<p> </p><output></output><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__n__closures = /* @__PURE__ */ new Set();
		let n = 1;
		_html(`<p>${_text_mark($scope1_id, "a", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><output></output>${_el_mark($scope1_id, "b")}`);
		_await($scope1_id, "c", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<button class=inc>${_text_mark($scope2_id, "b", y, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope2_id, "c", n, 2)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b0");
			_subscribe($await_content__n__closures, _scope($scope2_id, {}), "b1");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b2", 1);
		_patch_let($scope1_id, "b3", n);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_inner__closures, _scope($scope1_id, {
			f: n,
			g: $await_content__n__closures
		}), _client_guard($scope0_reason, 1) && "b2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_inner__closures });
});

// template.marko
const $setup = [[[
	"Tc",
	"a3",
	"",
	"a5"
]], ["a6"]];
_shells({
	a3: "a3;b%;<!><!><!>",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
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
	const $inner__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let inner = input.inner;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(8 | _updates_from($scope0_reason, 2) << 1);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_await_default({
					promise: input.promise,
					inner
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", $cg__input_promise);
				_subscribe($inner__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), $cg__input_promise && "a0", 0), "a1", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a2"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a4", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a4", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a5");
	_script($scope0_id, "a6");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a8", inner);
	_patch_let($scope0_id, "a9", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && ($ui__input_show || $ui__input_promise) && input.promise,
		i: $wi__input_show && inner,
		j: resolve,
		l: _write_if($scope0_reason, 2) && ($ui__input_promise || $ui__input_show) && $input_promise__closures,
		m: $inner__closures,
		k: $wi__input_show && $ui__input_show && $input_show__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xh", input.promise, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a7", "h");
}, 1);
