// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<p>inner</p>");
			_script($scope1_id, "__tests__/tags/child.marko/effect#0", 0);
			$wi__input_show && _scope($scope1_id, {}, "__tests__/tags/child.marko", "2:2");
			_resume_branch($scope1_id);
			return 0;
		}
	}, $scope0_id, "#text/0", $wg__input_show, $wg__input_show, 0, 0, 1);
	$wi__input_show && _scope($scope0_id, {}, "__tests__/tags/child.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let outer = true;
	let show = false;
	_html(`<div id=ref>init</div><button id=o>O</button>${_el_mark($scope0_id, "#button/0")}<button id=s>S</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (outer) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id();
			child_default({ show });
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		outer,
		show
	}, "__tests__/template.marko", 0, {
		outer: "1:6",
		show: "2:6"
	});
}, 1);
