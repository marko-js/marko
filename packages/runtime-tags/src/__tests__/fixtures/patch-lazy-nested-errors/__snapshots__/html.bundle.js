// data.ts
async function reviews(n) {
	if (!n) throw new Error("reviews down");
	return `Reviews of ${n}`;
}
async function item(n) {
	if (!n) throw new Error("items down");
	return `Details of ${n}`;
}

// item.marko
const $template = "<!><!><!>";
const $setup$1 = [[[
	"Ta",
	"a7",
	"a0"
]]];
_shells({
	a10: "a10;D ;<p> </p>",
	a9: "a9;D ;<p> </p>",
	a8: [[[["Pa", "a9"]]], ";b%;<!><!><!>"],
	a3: "a3",
	a7: [[[[
		"Ta",
		"a8",
		"a3"
	], ["Pb", "a10"]]], ";b%b%;<!><!><!><!>"],
	a0: "a0",
	a: [$setup$1, ";b%;<!><!><!>"]
});
var item_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0), $wg__input_n = _write_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_try($scope2_id, "a", () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_await($scope4_id, "a", reviews(input.n), (r) => {
				const $scope5_id = _scope_id();
				_html(`<p>${_text_mark($scope5_id, "a", r, $wg__input_n, $scope0_reason, 0)}</p>`);
				_scope($scope5_id, {});
			}, 1, 0, 1, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "a5", 1);
			$wi__input_n && _subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope4_id, {
				_: _scope_with_id($scope2_id),
				Ce: 3
			}), $cg__input_n && "a5", 0);
			$wi__input_n && _resume_branch($scope4_id);
		}, void 0, () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`No reviews for item ${_text_mark($scope3_id, "a", input.n, $wg__input_n * 2, $scope0_reason, 0)}`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "a4", $cg__input_n);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope3_id, {
				_: _scope_with_id($scope2_id),
				Ce: $wi__input_n && 2
			}), $cg__input_n && "a4", $wg__input_n);
			$wg__input_n || _resume_branch($scope3_id);
		}, 0, "a3", "a8");
		_await($scope2_id, "b", item(input.n), (i) => {
			const $scope6_id = _scope_id();
			_html(`<p>${_text_mark($scope6_id, "a", i, $wg__input_n, $scope0_reason, 0)}</p>`);
			_scope($scope6_id, {});
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a2", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			Ce: $wi__input_n && 1
		}), $cg__input_n && "a2", 0);
		_resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`Item ${_text_mark($scope1_id, "a", input.n, $wg__input_n * 2, $scope0_reason, 0)} is unavailable`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_n && "a1", $wg__input_n);
		$wg__input_n || _resume_branch($scope1_id);
	}, 0, "a0", "a7");
	_scope($scope0_id, {
		d: input.n,
		e: $wi__input_n && $input_n__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.n, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a6", "d");
});

// template.marko
const $Item_withLoadAssets = withLoadAssets(() => item_default, "a", flush, "_a");
const $setup = [
	[],
	["b0"],
	["d>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => ` D l%b/${_w0}&b`)("b%c")};${((_w0) => `<button> </button><!>${_w0}<!>`)($template)}`] });
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "d", 0);
	$Item_withLoadAssets({ n: input.n });
	_patch_child_end();
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", n);
	_scope($scope0_id, {
		h: n,
		d: _existing_scope($childScope)
	});
}, 1);
