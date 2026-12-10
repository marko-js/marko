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
	"a6",
	"",
	"a10"
]], ["a11"]];
_shells({
	a3: "a3;b%;<!><!><!>",
	a4: [[[["Pa", "a3"]]], ";b%;<!><!><!>"],
	a5: [[[[
		"Tb",
		"a4",
		"",
		"a8"
	]]], ";D l%;<h2> </h2><!><!>"],
	a6: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%b D ;<!><!><button class=call> </button>"],
	a2: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	const $input_outer__closures = /* @__PURE__ */ new Set();
	let held = null;
	let shown = "none";
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.outer, (outer) => {
			const $scope2_id = _scope_id();
			_html(`<h2>${_text_mark($scope2_id, "a", outer, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
			_try($scope2_id, "b", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", input.items, (items) => {
					const $scope4_id = _scope_id();
					_for_of(items, (item) => {
						const $scope5_id = _scope_id();
						_filled_guard($scope0_reason, 1) && _patch_write($scope5_id, "xd", item?.label, !_server_guard($scope0_reason, 1));
						_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
						const $childScope = _peek_scope_id($scope5_id, "a", 0);
						child_default({
							actions: { read: _bind_resume(() => item.label, "a0", $scope5_id) },
							label: item.label,
							hold: _bind_resume(function(actions) {
								held = actions;
							}, "a1", $scope5_id)
						});
						_patch_child_end();
						_scope($scope5_id, {
							d: item?.label,
							_: _scope_with_id($scope4_id),
							a: _existing_scope($childScope)
						});
					}, "id", $scope4_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 1);
					_scope($scope4_id, {});
				}, 1, 0, 1, 0, $scope0_reason, 1);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a7", 1);
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), _client_guard($scope0_reason, 1) && "a7", 0);
				_resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<em>inner</em>");
			}, void 0, "a8");
			_scope($scope2_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a9", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a9", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a10");
	_html(`<button class=call>${_text_mark($scope0_id, "c", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a11");
	_patch_let($scope0_id, "a12", held);
	_scope($scope0_id, {
		h: held,
		k: _write_if($scope0_reason, 1) && $input_items__closures,
		j: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_outer__closures
	});
}, 1);
