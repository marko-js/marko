// tags/show-await.marko
const $template = "<!><!><!>";
function clientOnly() {
	throw new Error("client only");
}
const $setup$1 = [[["Pa", "b6"]]];
_shells({
	b2: "b2",
	b5: "b5 b1!b0;D ;<span> </span>",
	b6: [[[[
		"Td",
		"b5",
		"b2"
	]], ["b3"]], "; D l b%;<button class=inc> </button><output></output><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__n__closures = /* @__PURE__ */ new Set();
		let n = 1;
		_html(`<button class=inc>${_text_mark($scope1_id, "b", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}<output></output>${_el_mark($scope1_id, "c")}`);
		_try($scope1_id, "d", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "a", typeof document === "object" && n ? clientOnly() : "ok")}</span>`);
			_script($scope2_id, "b0");
			_subscribe($await_content__n__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b1");
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<i>caught ${_text_mark($scope3_id, "a", err.message, 2, 4, 0)}</i>`);
			_scope($scope3_id, {});
		}, 0, "b2");
		_script($scope1_id, "b3");
		_patch_let($scope1_id, "b4", n);
		_scope($scope1_id, {
			g: n,
			h: $await_content__n__closures
		});
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $setup = [[[
	"Ta",
	"a2",
	"",
	"a4"
]]];
_shells({
	a2: "a2;b%;<!><!><!>",
	a: [$setup, ";b%;<!><!><!>"],
	a1: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_show__OR__input_promise = _write_if($scope0_reason, 0), $ui__input_promise = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_await_default({ promise: input.promise });
				_patch_child_end();
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", $cg__input_promise);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, {
					_: $wi__input_show__OR__input_promise && _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), $cg__input_promise && "a0", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a1"], $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a3", $cg__input_show);
		$wi__input_show__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a3", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_promise && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a4");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_promise) && input.promise,
		g: _write_if($scope0_reason, 2) && ($ui__input_promise || $ui__input_show) && $input_promise__closures,
		f: $wi__input_show && $ui__input_show && $input_show__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a5", "e");
}, 1);
