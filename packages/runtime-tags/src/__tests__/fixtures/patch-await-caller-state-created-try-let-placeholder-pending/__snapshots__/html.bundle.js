// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b5"]]];
_shells({
	b3: "b3",
	b4: "b4 !b0; D lD ;<button class=m> </button><span> </span>",
	b5: [[[[
		"Ta",
		"b4",
		"b3"
	]]], ";b%;<!><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			let m = x;
			_html(`<button class=m>${_text_mark($scope2_id, "b", m)}</button>${_el_mark($scope2_id, "a")}<span>${_text_mark($scope2_id, "c", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
			_script($scope2_id, "b0");
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "b1", $cg__input_promise);
			_filled_guard($scope0_reason, 0) && _patch_let($scope2_id, "b2", m);
			_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope2_id, {
				d: m,
				_: $wi__input_promise && _scope_with_id($scope1_id)
			}), $cg__input_promise && "b1");
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "a", err.message, 2, 4, 0));
			_scope($scope3_id, {});
		}, 0, "b3");
		$wi__input_promise && _scope($scope1_id, { d: _unfilled_if($scope0_reason, 0) && $await_content__x__closures });
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $setup = [[[
	"Tc",
	"a2",
	"",
	"a4"
]], ["a5"]];
_shells({
	a2: "a2;b%;<!><!><!>",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a1: [[
		["a0"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_await_default({ promise: p });
				_patch_child_end();
				_subscribe($p__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), "a0", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a3", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a3", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a4");
	_script($scope0_id, "a5");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a6", p);
	_patch_let($scope0_id, "a7", resolve);
	_scope($scope0_id, {
		h: $wi__input_show && p,
		i: resolve,
		k: $p__closures,
		j: $wi__input_show && _unfilled_if($scope0_reason, 1) && $input_show__closures
	});
}, 1);
