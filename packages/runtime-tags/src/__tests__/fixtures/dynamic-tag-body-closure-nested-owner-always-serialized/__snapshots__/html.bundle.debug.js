// tags/card.marko
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	});
});

// tags/heading.marko
var heading_default = _template("__tests__/tags/heading.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_depth = _write_guard($scope0_reason, 4), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_depth = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let $input_depth__closures;
	let count = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_depth__closures ||= new Set();
			_html(`<button id=inc>${_text_mark($scope1_id, "#text/1", count)}</button>${_el_mark($scope1_id, "#button/0")}`);
			_dynamic_tag($scope1_id, "#text/2", input.type, {}, _content_resume("__tests__/tags/heading.marko/content#1", () => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_html(`depth ${_text_mark($scope2_id, "#text/0", input.depth, $wg__input_depth * 2)}`);
				_write_if($scope0_reason, 1) && _subscribe($wi__input_depth && $input_depth__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/heading.marko", "4:6"), "__tests__/tags/heading.marko/subscribe/input_depth#2", $wg__input_depth);
			}, $scope1_id, ($scope) => [{ input_depth: input.depth }, { _: $scope($scope0_id) }]), 0, _write_guard($scope0_reason, 3));
			_script($scope1_id, "__tests__/tags/heading.marko/effect#0");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/heading.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $wg__input_show);
	_scope($scope0_id, {
		input_type: _write_if($scope0_reason, 2) && input.type,
		input_depth: _write_if($scope0_reason, 0) && input.depth,
		count: ($wg__input_show || $input_depth__closures) && count,
		"ClosureScopes:input_depth/8": $wi__input_depth && $input_depth__closures
	}, "__tests__/tags/heading.marko", 0, {
		input_type: ["input.type"],
		input_depth: ["input.depth"],
		count: "1:6"
	});
	$wg__input_show || _resume_branch($scope0_id);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	heading_default({
		type: card_default,
		depth: 0,
		show: true
	});
}, 1);
