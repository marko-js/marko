// tags/child.marko
const $Pick_content__walks = "b%c";
const $Pick_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button>t</button>`)($Pick_content__template, $Pick_content__template);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Pick_content__walks, $Pick_content__walks);
const $setup = [[], ["b0"]];
_shells({
	b2: "b2",
	b: `b !b0;${((_w0, _w1) => `b/${_w0}&/${_w1}& b`)($Pick_content__walks, $Pick_content__walks)};${((_w0, _w1) => `<!>${_w0}${_w1}<button>t</button>`)($Pick_content__template, $Pick_content__template)}`
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_tag = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let t = "b";
	const Pick = { content: _content("b1", ({ a, as: $temp_as }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		const $scope1_reason = _scope_reason(), $ui__$temp_as = _unfilled_if($scope1_reason, 2), $wi__a__OR__$temp_as = _write_if($scope1_reason, 0);
		_dynamic_tag($scope1_id, "a", $temp_as, {}, 2, _content_resume("b2", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(_text_mark($scope2_id, "a", a, 0, $scope1_reason, 1));
			_unfilled_if($scope1_reason, 1) && _patch_subscribe($scope2_id, "b3");
			_scope($scope2_id, { _: $wi__a__OR__$temp_as && _scope_with_id($scope1_id) });
		}, $scope1_id, ($scope) => [$scope && ($scope1_page || _filled_guard($scope1_reason, 1) && _patch_write($scope1_id, "xd", a) && _patch_subscribers($scope1_id, "b5", "d"), { d: a })]), 0, _write_guard($scope1_reason, 2), $scope1_reason, 2);
		$wi__a__OR__$temp_as && _scope($scope1_id, { d: _write_if($scope1_reason, 2) && $ui__$temp_as && a }) || _filled_guard($scope1_reason, 1) && $ui__$temp_as && _patch_write($scope1_id, "xd", a, 1) && _patch_subscribers($scope1_id, "b5", "d");
	}, $scope0_id) };
	_set_scope_reason(34);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	Pick.content({
		a: 1,
		as: t
	});
	_patch_child_end();
	_set_scope_reason($uf__input_tag << 1 | $uf__input_tag << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 2);
	Pick.content({
		a: 2,
		as: input.tag
	});
	_patch_child_end();
	_html(`<button>t</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b4", t);
	_scope($scope0_id, {
		g: t,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({ tag: input.tag });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	$fg__input_tag && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.tag }) || $fg__input_tag && $ui__input_on && _patch_write($scope0_id, "xe", input.tag, !_server_guard($scope0_reason, 1));
}, 1);
