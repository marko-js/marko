// tags/custom-tag.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var custom_tag_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.thing, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a6"],
	["b>", $setup$1]
];
_shells({
	a1: "a1,Goodbye",
	a0: "a0,Hello",
	a: [$setup, `;${((_w0) => ` b/${_w0}&%c`)("D%l")};${((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_name = _client_guard($scope0_reason, 1), $wg__input_name = _write_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 0), $wi__input_name = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_name__closures = /* @__PURE__ */ new Set();
	let on = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(2);
	let $thing;
	$thing = attrTag({ content: _content("a0", () => {
		_scope_reason();
		_scope_id();
		_html("Hello");
	}, $scope0_id, 0) });
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	custom_tag_default({ thing: $thing });
	_patch_child_end();
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			let $thing2;
			if (input.x) $thing2 = attrTag({ content: _content("a3", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`Hi ${_text_mark($scope2_id, "a", input.name, $wg__input_name * 2)}`);
				$cg__input_name && _patch_render($scope2_id, "a2");
				_subscribe($wi__input_name && $input_name__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_name && "a2", $wg__input_name);
			}, $scope1_id) });
			else $thing2 = attrTag({ content: _content("a4", () => {
				_scope_reason();
				_scope_id();
				_html("Bye");
			}, $scope1_id) });
			const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
			custom_tag_default({ thing: $thing2 });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a5");
			_scope($scope1_id, { a: _write_if($scope0_reason, 0) && _existing_scope($childScope2) });
			return 0;
		}
	}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_script($scope0_id, "a6");
	$fg__input_x && _patch_render($scope0_id, "a5", "f");
	_patch_let($scope0_id, "a8", on);
	_scope($scope0_id, {
		f: input.x,
		g: input.name,
		h: on,
		b: _existing_scope($childScope),
		j: $wi__input_name && $input_name__closures
	}) || ($fg__input_x && _patch_write($scope0_id, "xf", input.x, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.name, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a7", "g"));
}, 1);
