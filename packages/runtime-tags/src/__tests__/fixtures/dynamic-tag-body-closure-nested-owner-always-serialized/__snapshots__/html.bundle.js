// tags/card.marko
var card_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	_scope($scope0_id, {
		e: input.content,
		f: open
	});
});

// tags/heading.marko
var heading_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_depth = _write_guard($scope0_reason, 4), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_depth = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let $input_depth__closures;
	let count = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_depth__closures ||= /* @__PURE__ */ new Set();
			_html(`<button id=inc>${_text_mark($scope1_id, "b", count)}</button>${_el_mark($scope1_id, "a")}`);
			_dynamic_tag($scope1_id, "c", input.type, {}, _content_resume("c1", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_html(`depth ${_text_mark($scope2_id, "a", input.depth, $wg__input_depth * 2)}`);
				_write_if($scope0_reason, 1) && _subscribe($wi__input_depth && $input_depth__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "c2", $wg__input_depth);
			}, $scope1_id, ($scope) => [{ f: input.depth }, { _: $scope($scope0_id) }]), 0, _write_guard($scope0_reason, 3));
			_script($scope1_id, "c0");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && input.type,
		f: _write_if($scope0_reason, 0) && input.depth,
		g: ($wg__input_show || $input_depth__closures) && count,
		i: $wi__input_depth && $input_depth__closures
	});
	$wg__input_show || _resume_branch($scope0_id);
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	heading_default({
		type: card_default,
		depth: 0,
		show: true
	});
}, 1);
