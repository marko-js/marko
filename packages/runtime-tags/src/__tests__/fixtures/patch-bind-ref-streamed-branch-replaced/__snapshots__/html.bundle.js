// tags/child.marko
const $template = "<button class=hold>hold <!></button>";
const $walks = " Db%l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; Db%;<button class=hold>hold <!></button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [[[
	"Ta",
	"a10",
	"",
	"a13"
]], ["a14"]];
_shells({
	a9: "a9;b%;<!><!><!>",
	a10: [[[["Pa", "a9"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%b D ;<!><!><button class=call> </button>"],
	a8: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a11: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_data = _updates_from($scope0_reason, 0), $cg__input_data = _client_guard($scope0_reason, 0), $sg__input_data = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = /* @__PURE__ */ new Set();
	let held = null;
	let shown = "none";
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.data, (data) => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (data.first) {
					const $scope3_id = _scope_id();
					const text = "first:" + data.label;
					_filled_guard($scope0_reason, 0) && _patch_write($scope3_id, "xb", text, !$sg__input_data);
					_set_scope_reason($uf__input_data << 1 | $uf__input_data << 3);
					const $childScope = _peek_scope_id($scope3_id, "a", 0);
					child_default({
						actions: { read: _bind_resume(() => text, "a0", $scope3_id) },
						label: data.label,
						hold: _bind_resume(function(actions) {
							held = actions;
						}, "a1", $scope3_id)
					});
					_patch_child_end();
					$cg__input_data && _patch_render($scope3_id, "a4");
					$cg__input_data && _patch_render($scope3_id, "a5");
					_scope($scope3_id, {
						b: text,
						_: _scope_with_id($scope2_id),
						a: _existing_scope($childScope)
					});
					return 0;
				} else {
					const $scope4_id = _scope_id();
					const text = "second:" + data.label;
					_filled_guard($scope0_reason, 0) && _patch_write($scope4_id, "xb", text, !$sg__input_data);
					_set_scope_reason($uf__input_data << 1 | $uf__input_data << 3);
					const $childScope2 = _peek_scope_id($scope4_id, "a", 0);
					child_default({
						actions: { read: _bind_resume(() => text, "a2", $scope4_id) },
						label: data.label,
						hold: _bind_resume(function(actions) {
							held = actions;
						}, "a3", $scope4_id)
					});
					_patch_child_end();
					$cg__input_data && _patch_render($scope4_id, "a6");
					$cg__input_data && _patch_render($scope4_id, "a7");
					_scope($scope4_id, {
						b: text,
						_: _scope_with_id($scope2_id),
						a: _existing_scope($childScope2)
					});
					return 1;
				}
			}, $scope2_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a8", "a11"], $scope0_reason, 0);
			_scope($scope2_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a12", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_data__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_data && "a12", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a13");
	_html(`<button class=call>${_text_mark($scope0_id, "c", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a14");
	_patch_let($scope0_id, "a15", held);
	_scope($scope0_id, {
		g: held,
		i: _write_if($scope0_reason, 0) && $input_data__closures
	});
}, 1);
