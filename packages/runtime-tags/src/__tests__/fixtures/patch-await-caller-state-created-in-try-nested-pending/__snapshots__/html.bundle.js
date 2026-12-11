// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b2"]]];
_shells({
	b1: "b1;D ;<b> </b>",
	b2: [[[["Pb", "b1"]]], ";D l%;<p> </p><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.value, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", x, $wg__input_value, $scope0_reason, 0)}</p>`);
		_await($scope1_id, "b", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", y, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</b>`);
			_scope($scope2_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b0", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_inner__closures, _scope($scope1_id, {}), _client_guard($scope0_reason, 1) && "b0", $wg__input_value);
		$wg__input_value || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_inner__closures });
});

// template.marko
const $setup = [[[
	"Tc",
	"a3",
	"",
	"a6"
]], ["a7"]];
_shells({
	a3: "a3;D l%;<i> </i><!><!>",
	a: [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	a2: [[
		["a0", "a1"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $v__closures = /* @__PURE__ */ new Set();
	const $inner__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let v = input.value;
	let inner = Promise.resolve("i0");
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(10);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_await_default({
					value: v,
					inner
				});
				_patch_child_end();
				_subscribe($inner__closures, _subscribe($v__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), "a0", 0), "a1", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "b", 1, $wg__input_show, 1, 0, 0, ["a2"], $scope0_reason, 2);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a4", $cg__input_label);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a5", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a4", $wg__input_label || $wg__input_show), $cg__input_show && "a5", $wg__input_label || $wg__input_show);
		$wg__input_label || $wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a6");
	_script($scope0_id, "a7");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a8", v);
	_patch_let($scope0_id, "a9", inner);
	_patch_let($scope0_id, "a10", resolve);
	_scope($scope0_id, {
		i: $wi__input_show && v,
		j: $wi__input_show && inner,
		k: resolve,
		n: $v__closures,
		o: $inner__closures,
		l: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		m: $wi__input_show && _unfilled_if($scope0_reason, 2) && $input_show__closures
	});
}, 1);
