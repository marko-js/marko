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
	"a7",
	"a5",
	"a4"
]], ["a2"]];
_shells({
	a5: "a5",
	a8: "a8;b%;<!><!><!>",
	a7: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%b D ;<!><!><button class=call> </button>"],
	a9: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	let held = null;
	let shown = "none";
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.items, (items) => {
			const $scope2_id = _scope_id();
			_for_of(items, (item) => {
				const $scope3_id = _scope_id();
				_filled_guard($scope0_reason, 0) && _patch_write($scope3_id, "xd", item?.label, !_server_guard($scope0_reason, 0));
				_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
				const $childScope = _peek_scope_id($scope3_id, "a", 0);
				child_default({
					actions: { read: _bind_resume(() => item.label, "a0", $scope3_id) },
					label: item.label,
					hold: _bind_resume(function(actions) {
						held = actions;
					}, "a1", $scope3_id)
				});
				_patch_child_end();
				_scope($scope3_id, {
					d: item?.label,
					_: _scope_with_id($scope2_id),
					a: _existing_scope($childScope)
				});
			}, "id", $scope2_id, "a", 1, 1, 1, 0, 0, "a9", $scope0_reason, 0);
			_scope($scope2_id, {});
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a3", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a3", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, (err) => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html(`<strong>${_text_mark($scope5_id, "a", err.message, 1, 4, 0)}</strong>`);
		_scope($scope5_id, {});
	}, "a4", "a5", "a7");
	_html(`<button class=call>${_text_mark($scope0_id, "c", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a6", held);
	_scope($scope0_id, {
		g: held,
		i: _write_if($scope0_reason, 0) && $input_items__closures
	});
}, 1);
