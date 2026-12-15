// tags/wrap.marko
const $template$1 = "<button>toggle</button><div><!></div><!><!>";
const $walks$1 = " bD%l%c";
const $setup$1 = [[], ["c1"]];
_shells({ c: "c !c1; bD%l%;<button>toggle</button><div><!></div><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}<div>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 0);
	_html("</div>");
	_if(() => {}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_script($scope0_id, "c1");
	$fg__input_content && _patch_render($scope0_id, "c0", "f");
	_patch_let($scope0_id, "c2", open);
	_scope($scope0_id, {
		f: input.content,
		g: open
	}) || $fg__input_content && _patch_write($scope0_id, "xf", input.content, !_server_guard($scope0_reason, 0));
});

// child.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function check(fail, x) {
	if (fail) throw new Error("boom " + x);
	return x;
}
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a3: "a3",
	a4: "",
	a5: [[[[
		"Ta",
		"a4",
		"a3"
	]]]],
	a: [$setup, `;${((_w0) => `/${_w0}&b`)($walks$1)};${((_w0) => `${_w0}<!>`)($template$1)}`]
});
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail__OR__input_x = _write_guard($scope0_reason, 0), $cg__input_x = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_x__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: _content_resume("a5", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", check(input.fail, input.x), $wg__input_fail__OR__input_x, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a0");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1");
			_patch_render($scope2_id, "a2", ((_filled_guard($scope0_reason, 1) ? " ^^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^^e" : "")).slice(1), $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_x__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_fail && "a0", $wg__input_fail__OR__input_x), $cg__input_x && "a1", $wg__input_fail__OR__input_x);
			$wg__input_fail__OR__input_x || _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
			_scope($scope3_id, {});
		}, 0, "a3", "a4", 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, $scope0_id) });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.fail,
		e: input.x,
		f: _write_if($scope0_reason, 1) && $input_fail__closures,
		g: _write_if($scope0_reason, 2) && $input_x__closures,
		a: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.fail, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a6", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a7", "e"));
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
_shells({
	b: "b;b%;<!><!><!>",
	b2: [[
		[],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_fail = _filled_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 3) << 5);
			const $childScope = _peek_scope_id($scope1_id, "b", 0);
			$Child_withLoadAssets({
				fail: input.fail,
				x: input.x
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "b0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "b1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				b: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b2"], $scope0_reason, 1);
	$fg__input_fail && $cg__input_show && _patch_render($scope0_id, "b0", "e");
	$fg__input_x && $cg__input_show && _patch_render($scope0_id, "b1", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.fail,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.x
	}) || ($fg__input_fail && $ui__input_show && _patch_write($scope0_id, "xe", input.fail, !_server_guard($scope0_reason, 2)), $fg__input_x && $ui__input_show && _patch_write($scope0_id, "xf", input.x, !_server_guard($scope0_reason, 3)));
}, 1);
