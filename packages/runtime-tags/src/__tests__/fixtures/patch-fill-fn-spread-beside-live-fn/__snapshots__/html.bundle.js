// tags/card/index.marko
_shells({ b: "b;D ;<em> </em>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "a", input.fn("x"), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_scope($scope0_id, {});
});

// template.marko
_shells({ a: "a !a6;D%b ;<main><!><button>t</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !$sg__input_title);
	const [, , chars] = [..."ab", _bind_resume((s) => s + ":" + input.title, "a0", $scope0_id)];
	const [, items] = [...[input.title], _bind_resume((s) => s + "=" + input.title, "a1", $scope0_id)];
	const tag = _bind_resume((s) => s + "#" + input.title, "a2", $scope0_id);
	let show = true;
	_html("<main>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_title << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			card_default({ fn: chars });
			_patch_child_end();
			_set_scope_reason($uf__input_title << 1);
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			card_default({ fn: items });
			_patch_child_end();
			_set_scope_reason($uf__input_title << 1);
			const $childScope3 = _peek_scope_id($scope1_id, "c", 2);
			card_default({ fn: tag });
			_patch_child_end();
			$cg__input_title && _patch_render($scope1_id, "a3");
			$cg__input_title && _patch_render($scope1_id, "a4");
			$cg__input_title && _patch_render($scope1_id, "a5");
			_scope($scope1_id, {
				a: $wi__input_title && _existing_scope($childScope),
				b: $wi__input_title && _existing_scope($childScope2),
				c: $wi__input_title && _existing_scope($childScope3)
			});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button>t</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a6");
	$fg__input_title && _patch_render($scope0_id, "a3", "g");
	$fg__input_title && _patch_render($scope0_id, "a4", "i");
	$fg__input_title && _patch_render($scope0_id, "a5", "j");
	_patch_let($scope0_id, "a7", show);
	_scope($scope0_id, {
		e: input.title,
		g: chars,
		i: items,
		j: tag,
		k: show
	}) || ($fg__input_title && _patch_write($scope0_id, "xg", chars, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "xi", items, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "xj", tag, !$sg__input_title));
}, 1);
