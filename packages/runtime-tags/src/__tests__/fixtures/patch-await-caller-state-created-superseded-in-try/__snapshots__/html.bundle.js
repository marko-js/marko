// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[["Pa", "b1"]]];
_shells({
	b1: "b1;D%c%;<p><!>:<!></p>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_kind = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_kind = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_kind__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.kind, $wg__input_kind, $scope0_reason, 1)}:${_text_mark($scope1_id, "b", x, $wg__input_promise * 2, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b0", $cg__input_kind);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_kind__closures, _scope($scope1_id, {}), $cg__input_kind && "b0", $wg__input_promise || $wg__input_kind);
		$wg__input_promise || $wg__input_kind || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_kind__closures });
});

// template.marko
const $setup = [[[
	"Tb",
	"a2",
	"",
	"a5"
]], ["a6"]];
_shells({
	a2: "a2;D l%;<b> </b><!><!>",
	a: [$setup, "; b%;<button class=swap>swap</button><!><!>"],
	a1: [[
		["a0"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_await_default({
					promise: p,
					kind: "static"
				});
				_patch_child_end();
				_subscribe($p__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), "a0", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "b", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 2);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a3", $cg__input_label);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a4", $cg__input_show);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a3", $wg__input_label || $wg__input_show), $cg__input_show && "a4", $wg__input_label || $wg__input_show);
		$wg__input_label || $wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a5");
	_script($scope0_id, "a6");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a7", p);
	_scope($scope0_id, {
		h: $wi__input_show && p,
		k: $p__closures,
		i: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		j: $wi__input_show && _unfilled_if($scope0_reason, 2) && $input_show__closures
	});
}, 1);
