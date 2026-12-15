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
	"a4",
	"a3"
]], ["a7"]];
_shells({
	a3: "a3",
	a4: "a4 a6;b%b%;<!><!><!><!>",
	a: [$setup, ";b%b b D ;<!><!><button class=fail>fail</button><button class=call> </button>"],
	a2: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	const $failed__closures = /* @__PURE__ */ new Set();
	let held = null;
	let shown = "none";
	let failed = false;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id();
			_filled_guard($scope0_reason, 0) && _patch_write($scope2_id, "xd", item?.label, !_server_guard($scope0_reason, 0));
			_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
			const $childScope = _peek_scope_id($scope2_id, "a", 0);
			child_default({
				actions: { read: _bind_resume(() => item.label, "a0", $scope2_id) },
				label: item.label,
				hold: _bind_resume(function(actions) {
					held = actions;
				}, "a1", $scope2_id)
			});
			_patch_child_end();
			_scope($scope2_id, {
				d: item?.label,
				_: _scope_with_id($scope1_id),
				a: _existing_scope($childScope)
			});
		}, "id", $scope1_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
		_if(() => {}, $scope1_id, "b");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a5", $cg__input_items);
		_subscribe($failed__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_items && "a5"), "a6");
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("<strong>caught</strong>");
	}, 0, "a3", "a4");
	_html(`<button class=fail>fail</button>${_el_mark($scope0_id, "b")}<button class=call>${_text_mark($scope0_id, "d", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a7");
	_patch_let($scope0_id, "a8", held);
	_patch_let($scope0_id, "a9", failed);
	_scope($scope0_id, {
		h: held,
		k: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_items__closures,
		l: $failed__closures
	});
}, 1);
