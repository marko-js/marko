// template.marko
const $Pick_content__walks = "b%c";
const $Pick_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>next</button>`)($Pick_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($Pick_content__walks);
const $setup = [["#childScope/0>"], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko #childScope/0>!__tests__/template.marko_0;${((_w0) => `b/${_w0}& b`)($Pick_content__walks)};${((_w0) => `<!>${_w0}<button>next</button>`)($Pick_content__template)}`,
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_items = _write_if($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	let sel = 0;
	const Pick = { content: _content("__tests__/template.marko_1*content", ({ sel }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__sel = _write_guard($scope1_reason, 0), $wi__sel = _write_if($scope1_reason, 0);
		_for_of(input.items, (item, i) => {
			const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
			$fg__input_items && _patch_write($scope2_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 0));
			_if(() => {
				if (i === sel) {
					const $scope3_id = _scope_id();
					_html(`<b>${_text_mark($scope3_id, "#text/0", item, $wg__input_items)}</b>`);
					$cg__input_items && _patch_render($scope3_id, "__tests__/template.marko_3_item#2:2/setup");
					($wi__input_items || $wi__sel) && _scope($scope3_id, { _: $wi__input_items && _scope_with_id($scope2_id) }, "__tests__/template.marko", "4:6");
					return 0;
				}
			}, $scope2_id, "#text/0", $wg__input_items || $wg__sel, $wg__sel, 0, 0, 1);
			$fg__input_items && _patch_render($scope2_id, "__tests__/template.marko_3_item#2:2/setup", "item");
			_patch_render($scope2_id, "__tests__/template.marko_2_sel#1:3/setup");
			($wi__input_items || $wi__sel) && _scope($scope2_id, {
				item: $wi__sel && item,
				"#LoopKey": i,
				_: _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "3:4", {
				item: "3:8",
				"#LoopKey": "3:14"
			});
		}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_2*shell", $scope0_reason, 0);
		$cg__input_items && _patch_render($scope1_id, "__tests__/template.marko_1_input_items#0:4/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, {
			sel: $wi__input_items && sel,
			_: $wi__input_items && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { sel: "2:16" }), $cg__input_items && "__tests__/template.marko_1_input_items#0:4/subscribe");
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Pick.content({ sel });
	_patch_child_end();
	_html(`<button>next</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_sel#5/fill", sel);
	_scope($scope0_id, {
		sel,
		"ClosureScopes:input_items/6": $wi__input_items && $input_items__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { sel: "1:6" });
}, 1);
