// tags/show-await.marko
const $template = "<!><!><!>";
function clientOnly() {
	throw new Error("client only");
}
const $setup = [[["Pa", "b6"]]];
_shells({
	b2: "b2",
	b5: "b5 b1!b0;D ;<span> </span>",
	b6: [[[[
		"Td",
		"b5",
		"b2"
	]], ["b3"]], "; D l b%;<button class=inc> </button><output></output><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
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
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({ promise: input.promise });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$fg__input_promise && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.promise }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 1));
}, 1);
