// tags/show-await.marko
const $template = "<!><!><!>";
const $setup$1 = [[[
	"Ta",
	"b8",
	"",
	"b6"
]]];
_shells({
	b7: "b7;D ;<p> </p>",
	b8: [[[["Pa", "b7"]]], ";b%;<!><!><!>"],
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (x) => {
			const $scope2_id = _scope_id();
			const read = _bind_resume(() => input.label + $global$1.theme, "b0", $scope2_id);
			_filled_guard((2 | $uf__input_label) << 1, 0) && _patch_write($scope2_id, "xe", read, !_server_guard((2 | $uf__input_label) << 1, 0));
			_html(`<p>${_text_mark($scope2_id, "a", x, $wg__input_promise, $scope0_reason, 0)}</p>`);
			_fill_global_subscribe("b1", $scope2_id, $cg__input_label);
			_script($scope2_id, "b2", $wg__input_promise, _filled_guard($scope0_reason, 1));
			_script($scope2_id, "b3", $wg__input_promise, _filled_guard((2 | $uf__input_label) << 1, 0));
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b4", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, { e: read }), $cg__input_label && "b4", $wg__input_promise);
			$wg__input_promise || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b5", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "b5", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<p>waiting</p>");
	}, void 0, "b6");
	_scope($scope0_id, {
		e: input.label,
		g: _write_if($scope0_reason, 1) && $input_label__closures,
		f: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b b/${_w0}&b`)("b%c")};${((_w0) => `<button class=open>pend</button><button class=settle>settle</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = Promise.resolve(0);
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}`);
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	show_await_default({
		promise: p,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", p);
	_patch_let($scope0_id, "a2", resolve);
	_scope($scope0_id, {
		h: resolve,
		c: _existing_scope($childScope)
	});
}, 1);
