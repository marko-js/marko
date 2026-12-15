// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_n = _write_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = new Set();
	_portal_class("body", "lazy-open");
	_portal_style_item("body", "--child", "1");
	const $portal_mask = _portal_attr("body", "data-n", input.n);
	_portal_resume($scope0_id, "__tests__/child.marko_0_#portal_resume#0/portal", 1, { "Portal:0": $portal_mask }, $wg__input_n);
	_portal_body("body", () => {
		const $scope1_id = _scope_id();
		_html(`<div class=lazy-modal>Lazy ${_text_mark($scope1_id, "#text/0", input.n, $wg__input_n * 2)}</div>`);
		$wi__input_n && _subscribe($input_n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/child.marko", "1:2"), "__tests__/child.marko_1_input_n#0:6/subscribe", $wg__input_n);
	}, $scope0_id, "#portal/1");
	const $portal_mask2 = _portal_attr("#slot", "data-child", input.n);
	_portal_resume($scope0_id, "__tests__/child.marko_0_#portal_resume#2/portal", $portal_mask2, {
		"Portal:2": "#slot",
		"Portal:1": $portal_mask2
	}, $wg__input_n, "Portal:2");
	_portal_attr("html", "data-lazy", "yes");
	_portal_resume($scope0_id, "__tests__/child.marko_0_#portal_resume#3/portal", 1);
	$wi__input_n && _scope($scope0_id, { "ClosureScopes:input_n/7": $input_n__closures }, "__tests__/child.marko", 0);
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let show = true;
	_portal_class("body", "root");
	_portal_style_item("body", "--base", "1");
	_portal_attr("body", "data-root", "yes");
	_html("<div id=slot></div>");
	const $portal_mask = _portal_attr("#slot", "data-page", n);
	_portal_resume($scope0_id, 0, $portal_mask, {
		"Portal:1": "#slot",
		"Portal:0": $portal_mask
	}, 1, "Portal:1");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id();
			$Child_withLoadAssets({ n });
			_scope($scope1_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button id=inc>+</button>${_el_mark($scope0_id, "#button/1")}<button id=toggle>Toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		n,
		show
	}, "__tests__/template.marko", 0, {
		n: "2:6",
		show: "3:6"
	});
}, 1);
