// lazy.marko
const $template = "<button class=child><!>:<!></button>";
const $walks = " D%c%l";
const $setup = [[], ["a0"]];
_shells({ a: "a !a0; D%c%;<button class=child><!>:<!></button>" });
var lazy_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=child>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "c", count, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, { g: count });
});

// template.marko
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "a", flush, "_a");
_shells({
	b6: [[
		["b2"],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`],
	b: "b !b0; b%;<button class=open>inc</button><!><!>",
	b4: [[[["Pa", "b6"]]], ";b%;<!><!><!>"]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 1), $fg__input_label2 = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", Promise.resolve(input.label), (x) => {
				const $scope2_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 1);
				$fg__input_label && _patch_write($scope2_id, "xd", x, !$sg__input_label);
				_set_scope_reason(6);
				const $childScope = _peek_scope_id($scope2_id, "b", 0);
				$Lazy_withLoadAssets({ label: x + n });
				_patch_child_end();
				_script($scope2_id, "b1", 0, $fg__input_label);
				_patch_render($scope2_id, "b7", $fg__input_label && "d");
				_subscribe($n__closures, _scope($scope2_id, {
					d: x,
					b: _existing_scope($childScope)
				}), "b2", 0);
				_resume_branch($scope2_id);
			}, 1, 0, 0, $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b5");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b4"], $scope0_reason, 0);
	_script($scope0_id, "b0");
	$fg__input_label2 && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b5", "f");
	_patch_let($scope0_id, "b3", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		g: n,
		i: $n__closures
	}) || $fg__input_label2 && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !$sg__input_label);
}, 1);
