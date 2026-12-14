// tags/counter.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; D ;<button> </button>" });
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", n);
	_scope($scope0_id, { c: n });
});

// template.marko
const SITE = "Shop";
function throwIt() {
	throw new Error("boom");
}
_shells({
	a1: "a1",
	a2: [[
		[],
		[],
		["c>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `D%c%l/${_w0}&%c`)($walks)};${/*@__PURE__*/ ((_w0) => `<p><!> <!></p>${_w0}<!><!>`)($template)}`],
	a: "a; ;<main></main>",
	a3: [[[[
		"Ta",
		"a2",
		"a1"
	]]], ";b%;<!><!><!>"],
	a0: "a0; ; "
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_pages = _write_guard($scope0_reason, 0), $cg__input_pages = _client_guard($scope0_reason, 0), $wi__input_pages = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<main>");
	_for_of(input.pages, (page) => {
		const $scope1_id = _scope_id(), $ui__input_pages = _unfilled_if($scope0_reason, 0);
		const $for_content__page_title__closures = /* @__PURE__ */ new Set();
		const $for_content__page_fail__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id(), $ui__input_pages2 = _unfilled_if($scope0_reason, 0);
			_html(`<p>${_text_mark($scope2_id, "a", SITE, 0, 0, 0)} ${_text_mark($scope2_id, "b", page.title, $wg__input_pages * 2, $scope0_reason, 0)}</p>`);
			const $childScope = _peek_scope_id($scope2_id, "c", 0);
			counter_default({});
			_patch_child_end();
			_if(() => {
				if (page.fail) {
					const $scope4_id = _scope_id();
					_html(_text_mark($scope4_id, "a", throwIt(), 0, 0, 0));
					_scope($scope4_id, {});
					return 0;
				}
			}, $scope2_id, "d", 1, $wg__input_pages, 1, 0, 0, ["a0"], $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a4", $cg__input_pages);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a5", $cg__input_pages);
			_subscribe($ui__input_pages2 && $for_content__page_fail__closures, _subscribe($ui__input_pages2 && $for_content__page_title__closures, _scope($scope2_id, {
				_: $wi__input_pages && _scope_with_id($scope1_id),
				c: _existing_scope($childScope)
			}), $cg__input_pages && "a4", $wg__input_pages), $cg__input_pages && "a5", $wg__input_pages);
			$wg__input_pages || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("caught");
		}, 0, "a1", "a2");
		$wi__input_pages && _scope($scope1_id, {
			f: $ui__input_pages && $for_content__page_title__closures,
			g: $ui__input_pages && $for_content__page_fail__closures
		});
	}, "key", $scope0_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 0);
	_html(`</main>${_el_mark($scope0_id, "a")}`);
	_scope($scope0_id, {});
}, 1);
