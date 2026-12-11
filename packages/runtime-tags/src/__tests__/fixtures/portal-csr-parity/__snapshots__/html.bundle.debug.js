// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let active = true;
	let count = 1;
	let open = false;
	let target = "body";
	_html("<div id=slot></div>");
	_portal_class("html", ["app", { "is-active": active }]);
	_portal_attr("html", "data-mode", active ? "on" : "off");
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#4/portal");
	_portal_class("body", { active });
	_portal_style("body", { "--root": count });
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#5/portal");
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_portal_class(target, { highlight: count > 1 });
			_portal_style(target, { "--count": count });
			_portal_attr(target, "data-count", count);
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", 1);
			_portal_body(target, () => {
				const $scope2_id = _scope_id();
				_html(`<div class=modal><span class=val>${_text_mark($scope2_id, "#text/0", count)}</span><button id=inc>Inc</button>${_el_mark($scope2_id, "#button/1")}</div>`);
				_script($scope2_id, "__tests__/template.marko_2");
				_subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "12:4"), "__tests__/template.marko_2_count#0:7/subscribe");
			}, $scope1_id, "#portal/1", 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "11:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button id=toggle-active>Active</button>${_el_mark($scope0_id, "#button/1")}<button id=toggle-open>Open</button>${_el_mark($scope0_id, "#button/2")}<button id=swap-target>Swap</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		active,
		count,
		open,
		target,
		"ClosureScopes:count/10": $count__closures
	}, "__tests__/template.marko", 0, {
		active: "1:6",
		count: "2:6",
		open: "3:6",
		target: "4:6"
	});
}, 1);
