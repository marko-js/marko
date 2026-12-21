// tags/card.marko
const $template = "<span> </span>";
const $setup = [[]];
_shells({ b: "b !;D ;<span> </span>" });
_stateful_return("b");
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let o = input.opts;
	const $return = o.label + "!";
	_html(`<span>${_text_mark($scope0_id, "a", o.label)}</span>`);
	_filled_guard($scope0_reason, 0) && ($scope0_page || _patch_let($scope0_id, "b0", { label: o?.label }));
	_scope($scope0_id, {});
	return $return;
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		["a1"],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}&D l b`)("D l")};${/*@__PURE__*/ ((_w0) => `${_w0}<p> </p><button>log</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0, 1);
			let v = card_default({ opts: { label: input.label } });
			_var($scope1_id, "b", $childScope, "a0");
			_patch_child_end();
			_html(`<p>${_text_mark($scope1_id, "c", v)}</p><button>log</button>${_el_mark($scope1_id, "d")}`);
			_script($scope1_id, "a1");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, {
				e: v,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
}, 1);
