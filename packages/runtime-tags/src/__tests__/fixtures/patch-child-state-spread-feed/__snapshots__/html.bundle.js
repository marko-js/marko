// tags/tabs/index.marko
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;Db%;<div>a <!></div>",
	b2: "b2,<span>b</span>"
});
var tabs_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_tab = _write_if($scope0_reason, 0), $ui__input_tab = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.tab) {
			const $scope1_id = _scope_id();
			_html(`<div>a ${_text_mark($scope1_id, "a", input.tab.on, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</div>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html("<span>b</span>");
			$wi__input_tab && _scope($scope2_id, {});
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b1", "b2"], $scope0_reason, 0);
	_filled_guard($scope0_reason, 1) && $ui__input_tab && _patch_write($scope0_id, "we", input.tab?.on, 1);
	_scope($scope0_id, { e: $wi__input_tab && ($ui__input_tab || _unfilled_if($scope0_reason, 1)) && input.tab?.on });
});

// template.marko
_shells({ a: "a !a0;D%b b ;<main><!><button class=flip>f</button><button class=toggle>t</button></main>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let on = false;
	const o = { on };
	_html("<main>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(10);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			tabs_default({ tab: attrTag({ on }) });
			_patch_child_end();
			_set_scope_reason(10);
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			tabs_default({ tab: attrTag({ ...o }) });
			_patch_child_end();
			_set_scope_reason(10);
			const $childScope3 = _peek_scope_id($scope1_id, "c", 2);
			tabs_default({ tab: { on } });
			_patch_child_end();
			_scope($scope1_id, {
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2),
				c: _existing_scope($childScope3)
			});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=flip>f</button>${_el_mark($scope0_id, "b")}<button class=toggle>t</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", show);
	_patch_let($scope0_id, "a2", on);
	_scope($scope0_id, {
		d: show,
		e: on,
		f: o
	});
}, 1);
