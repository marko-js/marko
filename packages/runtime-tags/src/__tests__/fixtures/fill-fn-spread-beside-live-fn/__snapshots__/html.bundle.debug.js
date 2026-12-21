// tags/card/index.marko
var card_default = _template("__tests__/tags/card/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.fn("x"), _write_guard($scope0_reason, 0))}</em>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/card/index.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const [, , chars] = [..."ab", _resume_scoped((s) => s + ":" + input.title, "__tests__/template.marko/fn/$chars#0", $scope0_id)];
	const [, items] = [...[input.title], _resume_scoped((s) => s + "=" + input.title, "__tests__/template.marko/fn/$items#1", $scope0_id)];
	const tag = _resume_scoped((s) => s + "#" + input.title, "__tests__/template.marko/fn/$tag#2", $scope0_id);
	let show = true;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($wg__input_title << 1);
			const $childScope = _peek_scope_id();
			card_default({ fn: chars });
			_set_scope_reason($wg__input_title << 1);
			const $childScope2 = _peek_scope_id();
			card_default({ fn: items });
			_set_scope_reason($wg__input_title << 1);
			const $childScope3 = _peek_scope_id();
			card_default({ fn: tag });
			_scope($scope1_id, {
				"#childScope/0": $wi__input_title && _existing_scope($childScope),
				"#childScope/1": $wi__input_title && _existing_scope($childScope2),
				"#childScope/2": $wi__input_title && _existing_scope($childScope3)
			}, "__tests__/template.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_scope($scope0_id, {
		input_title: input.title,
		chars,
		items,
		tag,
		show
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		chars: "1:13",
		items: "2:11",
		tag: "3:8",
		show: "4:6"
	});
}, 1);
