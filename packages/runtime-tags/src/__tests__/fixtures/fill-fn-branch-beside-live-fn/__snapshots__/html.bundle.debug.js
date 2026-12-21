// tags/card/index.marko
var card_default = _template("__tests__/tags/card/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.fn("x"), _write_guard($scope0_reason, 0))}</em>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/card/index.marko", 0);
});

// template.marko
function $fmt2(s) {
	return s;
}
_resume("__tests__/template.marko/fn/$fmt2#1", $fmt2);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 3), $wi__input_title = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const fmt = input.flag ? _resume_scoped((s) => s + ":" + input.title, "__tests__/template.marko/fn/$fmt#0", $scope0_id) : $fmt2;
	const alt = input.alt || _resume_scoped((s) => s + "=" + input.title, "__tests__/template.marko/fn/$alt#2", $scope0_id);
	const last = (0, _resume_scoped((s) => s + ";" + input.title, "__tests__/template.marko/fn/$last#3", $scope0_id));
	const tag = _resume_scoped((s) => s + "#" + input.title, "__tests__/template.marko/fn/$tag#4", $scope0_id);
	let show = true;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_write_guard($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id();
			card_default({ fn: fmt });
			_set_scope_reason(_write_guard($scope0_reason, 1) << 1);
			const $childScope2 = _peek_scope_id();
			card_default({ fn: alt });
			_set_scope_reason($wg__input_title << 1);
			const $childScope3 = _peek_scope_id();
			card_default({ fn: last });
			_set_scope_reason($wg__input_title << 1);
			const $childScope4 = _peek_scope_id();
			card_default({ fn: tag });
			_scope($scope1_id, {
				"#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope),
				"#childScope/1": _write_if($scope0_reason, 1) && _existing_scope($childScope2),
				"#childScope/2": $wi__input_title && _existing_scope($childScope3),
				"#childScope/3": $wi__input_title && _existing_scope($childScope4)
			}, "__tests__/template.marko", "7:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#5");
	_scope($scope0_id, {
		input_flag: $wi__input_title && input.flag,
		input_title: input.title,
		input_alt: $wi__input_title && input.alt,
		fmt,
		alt,
		last,
		tag,
		show
	}, "__tests__/template.marko", 0, {
		input_flag: ["input.flag"],
		input_title: ["input.title"],
		input_alt: ["input.alt"],
		fmt: "1:8",
		alt: "2:8",
		last: "3:8",
		tag: "4:8",
		show: "5:6"
	});
}, 1);
