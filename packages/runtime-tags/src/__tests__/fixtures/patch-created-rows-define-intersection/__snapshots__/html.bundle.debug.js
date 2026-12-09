// template.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<i> </i>";
const $template = "<button>+</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>+</button><!><!>",
	"__tests__/template.marko_1*shell": `__tests__/template.marko_1*shell #childScope/0> __tests__/template.marko_1_n#0:6/setup;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks)};${$Inner_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 2), $wi__input_x = _write_if($scope0_reason, 2), $wg__input_x = _write_guard($scope0_reason, 2), $cg__input_x = _client_guard($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 1), $sg__input_x = _server_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__c__closures = new Set();
		const c = `${item.id}${input.x}:`;
		_filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:c", c, !$sg__input_x);
		const Inner = { content: _content("__tests__/template.marko_2*content", ({ k }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason(), $wg__k = _write_guard($scope2_reason, 0);
			_html(`<i>${_text_mark($scope2_id, "#text/0", c + k, $wg__input_x || $wg__k, (1 | $uf__input_x) << 1, 0)}</i>`);
			_unfilled_if((1 | $uf__input_x) << 1, 0) && $cg__input_x && _patch_subscribe($scope2_id, "__tests__/template.marko_2_c#1:3/subscribe");
			_patch_render($scope2_id, "__tests__/template.marko_2_c#1:3_k#3/setup", _filled_guard($scope0_reason, 2) && "^c", (1 | $uf__input_x) << 1, 0);
			_subscribe(_unfilled_if((1 | $uf__input_x) << 1, 0) && $wi__input_x && $for_content__c__closures, _scope($scope2_id, {
				k: $wi__input_x && k,
				_: ($wi__input_x || _write_if($scope2_reason, 0)) && _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "5:4", { k: "5:19" }), _client_guard((1 | $uf__input_x) << 1, 0) && "__tests__/template.marko_2_c#1:3/subscribe", $wg__input_x || $wg__k);
		}, $scope1_id) };
		_set_scope_reason(2);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		Inner.content({ k: n });
		_patch_child_end();
		$cg__input_x && _patch_render($scope1_id, "__tests__/template.marko_1_input_x#0:5/setup");
		_scope($scope1_id, {
			"#LoopKey": _unfilled_if($scope0_reason, 2) && item?.id,
			c,
			_: _scope_with_id($scope0_id),
			"ClosureScopes:c/9": $wi__input_x && $for_content__c__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "3:2", {
			"#LoopKey": ["item.id", "3:6"],
			c: "4:10"
		});
	}, "id", $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_x && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_x#0:5/setup", "input_x");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#6/fill", n);
	_scope($scope0_id, {
		input_x: _write_if($scope0_reason, 1) && ($ui__input_items || _unfilled_if($scope0_reason, 2)) && input.x,
		n
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		n: "1:6"
	}) || $fg__input_x && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !$sg__input_x);
}, 1);
