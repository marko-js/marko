// tags/list.marko
var list_default = _template("__tests__/tags/list.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_item = _write_guard($scope0_reason, 0), $wi__input_item = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.item, (item) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", item.content, {}, 0, 0, $wg__input_item);
		$wi__input_item && _scope($scope1_id, {}, "__tests__/tags/list.marko", "1:2");
	}, 0, $scope0_id, "#text/0", $wg__input_item, $wg__input_item);
	$wi__input_item && _scope($scope0_id, {}, "__tests__/tags/list.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_o = _write_if($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $b2__closures = new Set();
	const $r__closures = new Set();
	const $firstExtra__closures = new Set();
	let $items = [{
		id: 1,
		extra: "x"
	}, {
		id: 2,
		extra: "y"
	}];
	_html(`<button id=rename>rename</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	let $item;
	forOf($items, ({ id, ...rest }) => $item = attrTags($item, { content: _content("__tests__/template.marko/content#2", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", id, _write_guard($scope2_reason, 1))}:${_text_mark($scope2_id, "#text/1", rest.extra, _write_guard($scope2_reason, 2) * 2)}</p><p>${_text_mark($scope2_id, "#text/2", String(rest.id), _write_guard($scope2_reason, 3))}:${_text_mark($scope2_id, "#text/3", rest.extra, _write_guard($scope2_reason, 4) * 2)}</p>`);
		_write_if($scope2_reason, 0) && _scope($scope2_id, {}, "__tests__/template.marko", "6:6");
	}, $scope0_id) }));
	const $childScope = _peek_scope_id();
	list_default({ item: $item });
	let $item2;
	forOf([["a", "b"], ["c", "d"]], ([first, ...others]) => $item2 = attrTags($item2, { content: _content("__tests__/template.marko/content#3", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", first, _write_guard($scope3_reason, 1))}${_text_mark($scope3_id, "#text/1", others[0], _write_guard($scope3_reason, 2) * 2)}${_text_mark($scope3_id, "#text/2", others.length, _write_guard($scope3_reason, 3) * 2)}</b>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "16:6");
	}, $scope0_id) }));
	list_default({ item: $item2 });
	const { a, ...r1 } = input.o;
	const { a: $a, b: $b, ...r2 } = r1;
	_set_scope_reason($wg__input_show << 1);
	let $item3;
	if (input.show) {
		$item3 = attrTag({ content: _content("__tests__/template.marko/content#4", () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<p${_attrs(r2, "#p/0", $scope4_id, "p")}>${_text_mark($scope4_id, "#text/1", r1.b, _write_guard($scope0_reason, 1))}</p>${_el_mark($scope4_id, "#p/0")}`);
			_script($scope4_id, "__tests__/template.marko/effect/r2#5");
			_subscribe($wi__input_o && $r__closures, _subscribe($wi__input_o && $b2__closures, _scope($scope4_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "26:6", { "EventAttributes:#p/0": ["...r2", "28:13"] }), "__tests__/template.marko/subscribe/b#6"), "__tests__/template.marko/subscribe/r2#7");
		}, $scope0_id) });
	}
	const $childScope2 = _peek_scope_id();
	list_default({ item: $item3 });
	_set_scope_reason($wg__input_show << 1);
	let $item4;
	if (input.show) {
		$item4 = attrTag({ content: _content("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			forOf([0], (items) => {
				const $scope5_id = _scope_id();
				_html(`<i>${_text_mark($scope5_id, "#text/0", $items[0].extra)}</i>`);
				_subscribe($firstExtra__closures, _scope($scope5_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "37:8"), "__tests__/template.marko/subscribe/firstExtra#8");
			});
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "35:6");
		}, $scope0_id) });
	}
	const $childScope3 = _peek_scope_id();
	list_default({ item: $item4 });
	_set_scope_reason(2);
	let $item5;
	forOf($items, (row) => $item5 = attrTags($item5, { content: _content("__tests__/template.marko/content#9", () => {
		const $scope6_reason = _scope_reason();
		const $scope6_id = _scope_id();
		_html(`<p>${_text_mark($scope6_id, "#text/0", typeof row.idChange, _write_guard($scope6_reason, 0))}</p>`);
		_write_if($scope6_reason, 0) && _scope($scope6_id, {}, "__tests__/template.marko", "44:6");
	}, $scope0_id) }));
	const $childScope4 = _peek_scope_id();
	list_default({ item: $item5 });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		$items,
		b: $wi__input_show && r1.b,
		r2: $wi__input_show && r2,
		firstExtra: $wi__input_show && $items?.[0]?.extra,
		"#childScope/1": _existing_scope($childScope),
		"ClosureScopes:b/16": $wi__input_o && $b2__closures,
		"ClosureScopes:r2/17": $wi__input_o && $r__closures,
		"#childScope/3": $wi__input_show && _existing_scope($childScope2),
		"ClosureScopes:firstExtra/18": $firstExtra__closures,
		"#childScope/4": $wi__input_show && _existing_scope($childScope3),
		"#childScope/5": _existing_scope($childScope4)
	}, "__tests__/template.marko", 0, {
		$items: "1:6",
		b: "27:16",
		r2: "27:22",
		firstExtra: "36:24"
	});
}, 1);
