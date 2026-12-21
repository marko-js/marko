// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let $count__closures;
	let outer = true;
	let inner = true;
	let count = 0;
	_html(`<div><button id=outer></button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (outer) {
			const $scope1_id = _scope_id();
			$count__closures ||= new Set();
			_html(`<button id=inner></button>${_el_mark($scope1_id, "#button/0")}`);
			_if(() => {
				if (inner) {
					const $scope2_id = _scope_id();
					_html(`<button id=count>${_text_mark($scope2_id, "#text/1", count)}</button>${_el_mark($scope2_id, "#button/0")}`);
					_script($scope2_id, "__tests__/template.marko/effect#2");
					_subscribe($count__closures, _scope($scope2_id, {}, "__tests__/template.marko", "8:6"), "__tests__/template.marko/subscribe/count#3");
					return 0;
				}
			}, $scope1_id, "#text/1", 1, 1, 0, 0, 1);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_scope($scope1_id, {}, "__tests__/template.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_html(" hello</div>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		outer,
		inner,
		count,
		"ClosureScopes:count/6": $count__closures
	}, "__tests__/template.marko", 0, {
		outer: "1:6",
		inner: "2:6",
		count: "3:6"
	});
}, 1);
